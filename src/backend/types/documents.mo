import Storage "mo:caffeineai-object-storage/Storage";
import Common "common";

module {
  // Legacy category kept for graceful migration; new documents use sectionId
  public type DocumentCategory = {
    #Certificates;
    #Reports;
    #Other;
  };

  public type SortField = {
    #UploadDate;
    #Name;
  };

  public type SortOrder = {
    #Asc;
    #Desc;
  };

  // A section replaces the old Policies category; built-in sections have isBuiltIn = true
  // color is an optional colour key (e.g. "indigo", "teal") for display purposes
  public type Section = {
    id : Nat;
    name : Text;
    isBuiltIn : Bool;
    owner : Principal; // anonymous principal for built-in sections
    color : Text;      // colour key or hex; defaults to "slate" when not set
  };

  public type DocumentInput = {
    name : Text;
    sectionId : Nat;
    description : Text;
    fileSize : Nat;
    blob : Storage.ExternalBlob;
  };

  public type Document = {
    id : Common.DocumentId;
    name : Text;
    sectionId : Nat; // references Section.id
    description : Text;
    uploader : Principal;
    uploaderName : Text;
    uploadDate : Common.Timestamp;
    fileSize : Nat;
    blob : Storage.ExternalBlob;
  };

  public type ListDocumentsFilter = {
    sectionId : ?Nat;
    keyword : ?Text;
    sortField : SortField;
    sortOrder : SortOrder;
  };
};
