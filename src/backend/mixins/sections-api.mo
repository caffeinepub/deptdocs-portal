import List "mo:core/List";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import Types "../types/documents";
import SectionsLib "../lib/sections";

mixin (
  accessControlState : AccessControl.AccessControlState,
  sections : List.List<Types.Section>,
  documents : List.List<Types.Document>,
  accentColour : { var value : Text },
) {
  var nextSectionId : Nat = 8;

  // Returns built-in sections + the caller's own custom sections (includes color field)
  public query ({ caller }) func listSections() : async [Types.Section] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Login required");
    };
    SectionsLib.listSections(sections, caller);
  };

  // Creates a new custom section for the caller; error if name already exists for this user
  public shared ({ caller }) func createSection(name : Text, color : Text) : async { #ok : Types.Section; #err : Text } {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Login required");
    };
    let result = SectionsLib.createSection(sections, nextSectionId, caller, name, color);
    switch result {
      case (#ok _) { nextSectionId += 1 };
      case (#err _) {};
    };
    result;
  };

  // Renames/recolours a custom section owned by the caller; error if not found or not authorized
  public shared ({ caller }) func updateSection(id : Nat, name : Text, color : Text) : async { #ok : Types.Section; #err : Text } {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Login required");
    };
    SectionsLib.updateSection(sections, id, caller, name, color);
  };

  // Deletes a custom section; documents in it move to "Other" (id 2); cannot delete built-in sections
  public shared ({ caller }) func deleteSection(id : Nat) : async { #ok; #err : Text } {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Login required");
    };
    SectionsLib.deleteSection(sections, documents, id, caller, 2);
  };

  // ── Accent colour ─────────────────────────────────────────────────────────

  // Public query: returns the current accent colour (default "indigo")
  public query func getAccentColour() : async Text {
    accentColour.value;
  };

  // Admin-only update: sets the accent colour
  public shared ({ caller }) func setAccentColour(colour : Text) : async { #ok; #err : Text } {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      return #err("Unauthorized: Admin role required");
    };
    accentColour.value := colour;
    #ok;
  };
};
