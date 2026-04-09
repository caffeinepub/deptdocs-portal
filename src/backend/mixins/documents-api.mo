import List "mo:core/List";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import Types "../types/documents";
import Common "../types/common";
import DocumentsLib "../lib/documents";

mixin (
  accessControlState : AccessControl.AccessControlState,
  documents : List.List<Types.Document>,
  userProfiles : Map.Map<Principal, Text>,
) {
  var nextDocId : Nat = 0;

  public shared ({ caller }) func uploadDocument(input : Types.DocumentInput) : async Types.Document {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Login required");
    };
    let uploaderName = switch (userProfiles.get(caller)) {
      case (?name) name;
      case null caller.toText();
    };
    let doc = DocumentsLib.addDocument(documents, nextDocId, caller, uploaderName, input, Time.now());
    nextDocId += 1;
    doc;
  };

  public query ({ caller }) func listDocuments(filter : Types.ListDocumentsFilter) : async [Types.Document] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Login required");
    };
    let isAdmin = AccessControl.hasPermission(accessControlState, caller, #admin);
    DocumentsLib.listDocuments(documents, filter, caller, isAdmin);
  };

  public query ({ caller }) func getDocument(id : Common.DocumentId) : async ?Types.Document {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Login required");
    };
    let isAdmin = AccessControl.hasPermission(accessControlState, caller, #admin);
    DocumentsLib.getDocument(documents, id, caller, isAdmin);
  };

  public shared ({ caller }) func deleteDocument(id : Common.DocumentId) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Login required");
    };
    let isAdmin = AccessControl.hasPermission(accessControlState, caller, #admin);
    DocumentsLib.deleteDocument(documents, id, caller, isAdmin);
  };
};
