import List "mo:core/List";
import Principal "mo:core/Principal";
import Text "mo:core/Text";
import Types "../types/documents";

module {
  // ── Built-in section definitions ─────────────────────────────────────────

  // Returns all built-in sections plus custom sections owned by the caller
  public func listSections(
    sections : List.List<Types.Section>,
    caller : Principal,
  ) : [Types.Section] {
    sections.filter(func(s) {
      s.isBuiltIn or Principal.equal(s.owner, caller)
    }).toArray();
  };

  // Creates a new user-specific section; errors if name duplicates an existing visible section
  public func createSection(
    sections : List.List<Types.Section>,
    nextId : Nat,
    caller : Principal,
    name : Text,
    color : Text,
  ) : { #ok : Types.Section; #err : Text } {
    let trimmed = name; // keep user's capitalisation, check case-insensitively
    let lower = trimmed.toLower();

    // Check for duplicate among built-ins and caller's own sections
    let duplicate = sections.any(func(s) {
      (s.isBuiltIn or Principal.equal(s.owner, caller)) and s.name.toLower() == lower
    });
    if (duplicate) {
      return #err("A section with this name already exists.");
    };

    let newSection : Types.Section = {
      id       = nextId;
      name     = trimmed;
      isBuiltIn = false;
      owner    = caller;
      color    = color;
    };
    sections.add(newSection);
    #ok(newSection);
  };

  // Renames/recolours a custom section owned by the caller
  public func updateSection(
    sections : List.List<Types.Section>,
    id : Nat,
    caller : Principal,
    name : Text,
    color : Text,
  ) : { #ok : Types.Section; #err : Text } {
    switch (sections.findIndex(func(s) { s.id == id })) {
      case null { #err("Section not found.") };
      case (?idx) {
        let existing = sections.at(idx);
        if (existing.isBuiltIn) {
          return #err("Cannot rename a built-in section.");
        };
        if (not Principal.equal(existing.owner, caller)) {
          return #err("Not authorized to rename this section.");
        };
        let lower = name.toLower();
        let duplicate = sections.any(func(s) {
          s.id != id and
          (s.isBuiltIn or Principal.equal(s.owner, caller)) and
          s.name.toLower() == lower
        });
        if (duplicate) {
          return #err("A section with this name already exists.");
        };
        let updated : Types.Section = { existing with name = name; color = color };
        sections.put(idx, updated);
        #ok(updated);
      };
    };
  };

  // Deletes a custom section; moves its documents to otherSectionId first
  public func deleteSection(
    sections : List.List<Types.Section>,
    documents : List.List<Types.Document>,
    id : Nat,
    caller : Principal,
    otherSectionId : Nat,
  ) : { #ok; #err : Text } {
    switch (sections.findIndex(func(s) { s.id == id })) {
      case null { #err("Section not found.") };
      case (?idx) {
        let s = sections.at(idx);
        if (s.isBuiltIn) {
          return #err("Cannot delete a built-in section.");
        };
        if (not Principal.equal(s.owner, caller)) {
          return #err("Not authorized to delete this section.");
        };
        // Reassign documents from deleted section to otherSectionId
        documents.mapInPlace(func(doc) {
          if (doc.sectionId == id) { { doc with sectionId = otherSectionId } }
          else doc;
        });
        // Remove the section (swap with last for O(1) removal)
        let size = sections.size();
        let last = sections.at(size - 1);
        sections.put(idx, last);
        ignore sections.removeLast();
        #ok;
      };
    };
  };

  // Returns the section with the given id, or null
  public func getSectionById(
    sections : List.List<Types.Section>,
    id : Nat,
  ) : ?Types.Section {
    sections.find(func(s) { s.id == id });
  };
};
