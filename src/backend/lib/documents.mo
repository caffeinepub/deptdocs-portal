import List "mo:core/List";
import Principal "mo:core/Principal";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Types "../types/documents";
import Common "../types/common";

module {
  public func addDocument(
    documents : List.List<Types.Document>,
    nextId : Nat,
    caller : Principal,
    uploaderName : Text,
    input : Types.DocumentInput,
    now : Common.Timestamp,
  ) : Types.Document {
    let doc : Types.Document = {
      id           = nextId;
      name         = input.name;
      sectionId    = input.sectionId;
      description  = input.description;
      uploader     = caller;
      uploaderName = uploaderName;
      uploadDate   = now;
      fileSize     = input.fileSize;
      blob         = input.blob;
    };
    documents.add(doc);
    doc;
  };

  public func listDocuments(
    documents : List.List<Types.Document>,
    filter : Types.ListDocumentsFilter,
    caller : Principal,
    callerIsAdmin : Bool,
  ) : [Types.Document] {
    let filtered = documents.filter(func(doc) {
      // Access control: non-admins only see their own docs
      if (not callerIsAdmin and not Principal.equal(doc.uploader, caller)) {
        return false;
      };
      // Filter by sectionId if provided
      switch (filter.sectionId) {
        case (?sid) {
          if (doc.sectionId != sid) return false;
        };
        case null {};
      };
      // Filter by keyword if provided
      switch (filter.keyword) {
        case (?kw) {
          let lower = kw.toLower();
          if (not doc.name.toLower().contains(#text lower) and
              not doc.description.toLower().contains(#text lower)) {
            return false;
          };
        };
        case null {};
      };
      true;
    });

    let arr = filtered.toArray();

    // Sort by the requested field and order
    let sorted = arr.sort(func(a, b) {
      let cmp = switch (filter.sortField) {
        case (#Name) Text.compare(a.name, b.name);
        case (#UploadDate) {
          if (a.uploadDate < b.uploadDate) #less
          else if (a.uploadDate > b.uploadDate) #greater
          else #equal;
        };
      };
      switch (filter.sortOrder) {
        case (#Asc)  cmp;
        case (#Desc) switch cmp {
          case (#less)    #greater;
          case (#greater) #less;
          case (#equal)   #equal;
        };
      };
    });
    sorted;
  };

  public func getDocument(
    documents : List.List<Types.Document>,
    id : Common.DocumentId,
    caller : Principal,
    callerIsAdmin : Bool,
  ) : ?Types.Document {
    documents.find(func(doc) {
      doc.id == id and (callerIsAdmin or Principal.equal(doc.uploader, caller))
    });
  };

  public func deleteDocument(
    documents : List.List<Types.Document>,
    id : Common.DocumentId,
    caller : Principal,
    callerIsAdmin : Bool,
  ) : Bool {
    switch (documents.findIndex(func(doc) {
      doc.id == id and (callerIsAdmin or Principal.equal(doc.uploader, caller))
    })) {
      case null false;
      case (?idx) {
        // Remove by replacing with a filtered list — swap last element in place
        let size = documents.size();
        let last = documents.at(size - 1);
        documents.put(idx, last);
        ignore documents.removeLast();
        true;
      };
    };
  };

  public func isDuplicate(
    documents : List.List<Types.Document>,
    caller : Principal,
    name : Text,
  ) : Bool {
    let lower = name.toLower();
    documents.any(func(doc) {
      Principal.equal(doc.uploader, caller) and doc.name.toLower() == lower
    });
  };

  // Reassigns all documents in the given section to otherSectionId (used when deleting a section)
  public func moveSectionDocuments(
    documents : List.List<Types.Document>,
    fromSectionId : Nat,
    toSectionId : Nat,
  ) : () {
    documents.mapInPlace(func(doc) {
      if (doc.sectionId == fromSectionId) {
        { doc with sectionId = toSectionId };
      } else {
        doc;
      };
    });
  };
};
