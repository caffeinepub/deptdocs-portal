export type {
  AuditLogEntry,
  Document,
  DocumentId,
  DocumentInput,
  ListDocumentsFilter,
  Section,
  Timestamp,
} from "../backend";
export { AuditAction, SortField, SortOrder, UserRole } from "../backend";

export interface UserProfile {
  name: string;
}
