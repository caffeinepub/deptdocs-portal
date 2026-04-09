import List "mo:core/List";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import AccessControl "mo:caffeineai-authorization/access-control";
import CommonTypes "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  userProfiles : Map.Map<Principal, Text>,
  auditLog : List.List<CommonTypes.AuditLogEntry>,
  nextAuditId : { var value : Nat },
  adminLimit : { var value : Nat },
) {
  public query ({ caller }) func listUsers() : async [{ principal : Principal; role : AccessControl.UserRole; name : Text }] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can list users");
    };
    accessControlState.userRoles.entries().map(
      func((p, role) : (Principal, AccessControl.UserRole)) : { principal : Principal; role : AccessControl.UserRole; name : Text } {
        let name = switch (userProfiles.get(p)) {
          case (?n) n;
          case null "";
        };
        { principal = p; role; name };
      }
    ).toArray();
  };

  public shared ({ caller }) func assignUserRole(user : Principal, role : AccessControl.UserRole) : async { #ok; #err : Text } {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      return #err("Unauthorized: Only admins can assign user roles");
    };
    if (Principal.equal(caller, user)) {
      return #err("Admins cannot change their own role");
    };

    let currentRole = switch (accessControlState.userRoles.get(user)) {
      case (?r) r;
      case null #user;
    };

    // Enforce admin limit when promoting to admin
    if (role == #admin and currentRole != #admin) {
      let adminCount = accessControlState.userRoles.entries().foldLeft(
        0,
        func(acc : Nat, entry : (Principal, AccessControl.UserRole)) : Nat {
          let (_, r) = entry;
          if (r == #admin) acc + 1 else acc;
        }
      );
      if (adminCount >= adminLimit.value) {
        return #err("Admin limit reached: cannot promote more than " # adminLimit.value.toText() # " admins");
      };
    };

    // Guard: prevent demoting last admin
    if (currentRole == #admin and role != #admin) {
      let adminCount = accessControlState.userRoles.entries().foldLeft(
        0,
        func(acc : Nat, entry : (Principal, AccessControl.UserRole)) : Nat {
          let (_, r) = entry;
          if (r == #admin) acc + 1 else acc;
        }
      );
      if (adminCount <= 1) {
        return #err("Cannot demote the last admin");
      };
    };

    // Append audit log entry if role is changing to or from admin
    let action : ?CommonTypes.AuditAction = if (role == #admin and currentRole != #admin) {
      ?#GrantAdmin;
    } else if (role != #admin and currentRole == #admin) {
      ?#RevokeAdmin;
    } else {
      null;
    };

    switch (action) {
      case (?a) {
        let entry : CommonTypes.AuditLogEntry = {
          id = nextAuditId.value;
          actorPrincipal = caller;
          targetPrincipal = user;
          action = a;
          timestamp = Time.now();
        };
        auditLog.add(entry);
        nextAuditId.value += 1;
      };
      case null {};
    };

    AccessControl.assignRole(accessControlState, caller, user, role);
    #ok;
  };

  public query ({ caller }) func listAuditLog() : async [CommonTypes.AuditLogEntry] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view the audit log");
    };
    auditLog.reverseValues().toArray();
  };

  public query func getAdminLimit() : async Nat {
    adminLimit.value;
  };

  public shared ({ caller }) func setAdminLimit(newLimit : Nat) : async { #ok; #err : Text } {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      return #err("Unauthorized: Only admins can set the admin limit");
    };
    if (newLimit < 1) {
      return #err("Admin limit must be at least 1");
    };
    adminLimit.value := newLimit;
    #ok;
  };
};
