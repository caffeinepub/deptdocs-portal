import List "mo:core/List";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import MixinObjectStorage "mo:caffeineai-object-storage/Mixin";
import CommonTypes "types/common";
import DocTypes "types/documents";
import DocumentsMixin "mixins/documents-api";
import ProfileMixin "mixins/profile-api";
import SectionsMixin "mixins/sections-api";
import UsersMixin "mixins/users-api";



actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinObjectStorage();

  let documents = List.empty<DocTypes.Document>();
  let sections = List.fromArray<DocTypes.Section>([
    { id = 0; name = "Certificates";     isBuiltIn = true; owner = Principal.anonymous(); color = "indigo"  },
    { id = 1; name = "Reports";          isBuiltIn = true; owner = Principal.anonymous(); color = "teal"    },
    { id = 2; name = "Other";            isBuiltIn = true; owner = Principal.anonymous(); color = "slate"   },
    { id = 3; name = "HR Policies";      isBuiltIn = true; owner = Principal.anonymous(); color = "violet"  },
    { id = 4; name = "IT Policies";      isBuiltIn = true; owner = Principal.anonymous(); color = "sky"     },
    { id = 5; name = "Finance Policies"; isBuiltIn = true; owner = Principal.anonymous(); color = "amber"   },
    { id = 6; name = "Compliance";       isBuiltIn = true; owner = Principal.anonymous(); color = "rose"    },
    { id = 7; name = "General Policies"; isBuiltIn = true; owner = Principal.anonymous(); color = "emerald" },
  ]);
  let userProfiles = Map.empty<Principal, Text>();
  let accentColour = { var value : Text = "indigo" };
  let auditLog = List.empty<CommonTypes.AuditLogEntry>();
  let nextAuditId = { var value : Nat = 0 };
  let adminLimit = { var value : Nat = 10 };

  include DocumentsMixin(accessControlState, documents, userProfiles);
  include SectionsMixin(accessControlState, sections, documents, accentColour);
  include ProfileMixin(accessControlState, userProfiles);
  include UsersMixin(accessControlState, userProfiles, auditLog, nextAuditId, adminLimit);
};
