import List "mo:core/List";
import Principal "mo:core/Principal";
import NewTypes "types/documents";

module {
  // ── Old types (inline — copied from .old/src/backend/types/documents.mo) ──

  type OldSection = {
    id       : Nat;
    name     : Text;
    isBuiltIn : Bool;
    owner    : Principal;
  };

  // ── State shape aliases ────────────────────────────────────────────────────

  type OldActor = {
    sections : List.List<OldSection>;
  };

  type NewActor = {
    sections : List.List<NewTypes.Section>;
  };

  // Default colour palette applied to known built-in sections on migration
  func defaultColor(id : Nat) : Text {
    switch id {
      case 0 "indigo";
      case 1 "teal";
      case 2 "slate";
      case 3 "violet";
      case 4 "sky";
      case 5 "amber";
      case 6 "rose";
      case 7 "emerald";
      case _ "slate";
    };
  };

  public func run(old : OldActor) : NewActor {
    let sections = old.sections.map<OldSection, NewTypes.Section>(
      func(s) { { s with color = defaultColor(s.id) } }
    );
    { sections };
  };
};
