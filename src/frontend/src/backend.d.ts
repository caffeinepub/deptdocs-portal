import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export type Timestamp = bigint;
export interface ListDocumentsFilter {
    sortField: SortField;
    sortOrder: SortOrder;
    sectionId?: bigint;
    keyword?: string;
}
export interface Document {
    id: DocumentId;
    uploaderName: string;
    blob: ExternalBlob;
    name: string;
    description: string;
    fileSize: bigint;
    sectionId: bigint;
    uploader: Principal;
    uploadDate: Timestamp;
}
export interface AuditLogEntry {
    id: bigint;
    action: AuditAction;
    targetPrincipal: Principal;
    timestamp: Timestamp;
    actorPrincipal: Principal;
}
export interface DocumentInput {
    blob: ExternalBlob;
    name: string;
    description: string;
    fileSize: bigint;
    sectionId: bigint;
}
export type DocumentId = bigint;
export interface Section {
    id: bigint;
    owner: Principal;
    name: string;
    color: string;
    isBuiltIn: boolean;
}
export enum AuditAction {
    RevokeAdmin = "RevokeAdmin",
    GrantAdmin = "GrantAdmin"
}
export enum SortField {
    Name = "Name",
    UploadDate = "UploadDate"
}
export enum SortOrder {
    Asc = "Asc",
    Desc = "Desc"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    assignUserRole(user: Principal, role: UserRole): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    createSection(name: string, color: string): Promise<{
        __kind__: "ok";
        ok: Section;
    } | {
        __kind__: "err";
        err: string;
    }>;
    deleteDocument(id: DocumentId): Promise<boolean>;
    deleteSection(id: bigint): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    getAccentColour(): Promise<string>;
    getAdminLimit(): Promise<bigint>;
    getCallerUserProfile(): Promise<{
        name: string;
    } | null>;
    getCallerUserRole(): Promise<UserRole>;
    getDocument(id: DocumentId): Promise<Document | null>;
    getUserProfile(user: Principal): Promise<{
        name: string;
    } | null>;
    isCallerAdmin(): Promise<boolean>;
    listAuditLog(): Promise<Array<AuditLogEntry>>;
    listDocuments(filter: ListDocumentsFilter): Promise<Array<Document>>;
    listSections(): Promise<Array<Section>>;
    listUsers(): Promise<Array<{
        principal: Principal;
        name: string;
        role: UserRole;
    }>>;
    saveCallerUserProfile(profile: {
        name: string;
    }): Promise<void>;
    setAccentColour(colour: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    setAdminLimit(newLimit: bigint): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    updateSection(id: bigint, name: string, color: string): Promise<{
        __kind__: "ok";
        ok: Section;
    } | {
        __kind__: "err";
        err: string;
    }>;
    uploadDocument(input: DocumentInput): Promise<Document>;
}
