import type { Section, backendInterface } from "../backend";
import { AuditAction, SortField, SortOrder, UserRole } from "../backend";
import type { ExternalBlob } from "../backend";

class MockExternalBlob {
  getBytes(): Promise<Uint8Array<ArrayBuffer>> {
    return Promise.resolve(new Uint8Array(0));
  }
  getDirectURL(): string {
    return "https://example.com/mock-document.pdf";
  }
  static fromURL(_url: string) {
    return new MockExternalBlob();
  }
  static fromBytes(_blob: Uint8Array<ArrayBuffer>) {
    return new MockExternalBlob();
  }
  withUploadProgress(_onProgress: (percentage: number) => void) {
    return this;
  }
}

// Built-in sections matching backend
const builtInSections: Section[] = [
  { id: BigInt(0), name: "Certificates", color: "#6366f1", isBuiltIn: true, owner: { toString: () => "system" } as ReturnType<typeof import("@icp-sdk/core/principal").Principal.fromText> },
  { id: BigInt(1), name: "Reports", color: "#f59e0b", isBuiltIn: true, owner: { toString: () => "system" } as ReturnType<typeof import("@icp-sdk/core/principal").Principal.fromText> },
  { id: BigInt(2), name: "Other", color: "#10b981", isBuiltIn: true, owner: { toString: () => "system" } as ReturnType<typeof import("@icp-sdk/core/principal").Principal.fromText> },
  { id: BigInt(3), name: "HR Policies", color: "#f43f5e", isBuiltIn: true, owner: { toString: () => "system" } as ReturnType<typeof import("@icp-sdk/core/principal").Principal.fromText> },
  { id: BigInt(4), name: "IT Policies", color: "#8b5cf6", isBuiltIn: true, owner: { toString: () => "system" } as ReturnType<typeof import("@icp-sdk/core/principal").Principal.fromText> },
  { id: BigInt(5), name: "Finance Policies", color: "#0d9488", isBuiltIn: true, owner: { toString: () => "system" } as ReturnType<typeof import("@icp-sdk/core/principal").Principal.fromText> },
  { id: BigInt(6), name: "Compliance", color: "#d97706", isBuiltIn: true, owner: { toString: () => "system" } as ReturnType<typeof import("@icp-sdk/core/principal").Principal.fromText> },
  { id: BigInt(7), name: "General Policies", color: "#ec4899", isBuiltIn: true, owner: { toString: () => "system" } as ReturnType<typeof import("@icp-sdk/core/principal").Principal.fromText> },
];

let customSections: Section[] = [];
let nextSectionId = BigInt(100);
let mockAccentColour = "indigo";
let mockAdminLimit = BigInt(10);

const sampleDocuments = [
  {
    id: BigInt(1),
    name: "Annual Report 2024.pdf",
    description: "Comprehensive annual report covering department activities and financials for fiscal year 2024.",
    fileSize: BigInt(2048576),
    sectionId: BigInt(1),
    uploaderName: "Jane Smith",
    uploader: { toString: () => "principal-1" } as ReturnType<typeof import("@icp-sdk/core/principal").Principal.fromText>,
    uploadDate: BigInt(Date.now() - 7 * 24 * 60 * 60 * 1000) * BigInt(1000000),
    blob: new MockExternalBlob() as unknown as ExternalBlob,
  },
  {
    id: BigInt(2),
    name: "ISO 9001 Certificate.pdf",
    description: "Quality management system certification issued by the accreditation body.",
    fileSize: BigInt(512000),
    sectionId: BigInt(0),
    uploaderName: "John Doe",
    uploader: { toString: () => "principal-2" } as ReturnType<typeof import("@icp-sdk/core/principal").Principal.fromText>,
    uploadDate: BigInt(Date.now() - 14 * 24 * 60 * 60 * 1000) * BigInt(1000000),
    blob: new MockExternalBlob() as unknown as ExternalBlob,
  },
  {
    id: BigInt(3),
    name: "HR Policy Manual v3.pdf",
    description: "Updated human resources policy manual effective from January 2024.",
    fileSize: BigInt(1024000),
    sectionId: BigInt(3),
    uploaderName: "Alice Johnson",
    uploader: { toString: () => "principal-3" } as ReturnType<typeof import("@icp-sdk/core/principal").Principal.fromText>,
    uploadDate: BigInt(Date.now() - 30 * 24 * 60 * 60 * 1000) * BigInt(1000000),
    blob: new MockExternalBlob() as unknown as ExternalBlob,
  },
  {
    id: BigInt(4),
    name: "Q3 Performance Review.pdf",
    description: "Third quarter performance review and key metrics summary.",
    fileSize: BigInt(768000),
    sectionId: BigInt(1),
    uploaderName: "Bob Williams",
    uploader: { toString: () => "principal-4" } as ReturnType<typeof import("@icp-sdk/core/principal").Principal.fromText>,
    uploadDate: BigInt(Date.now() - 60 * 24 * 60 * 60 * 1000) * BigInt(1000000),
    blob: new MockExternalBlob() as unknown as ExternalBlob,
  },
  {
    id: BigInt(5),
    name: "Safety Training Certificate.pdf",
    description: "Workplace safety training completion certificate for all staff.",
    fileSize: BigInt(256000),
    sectionId: BigInt(0),
    uploaderName: "Carol Martinez",
    uploader: { toString: () => "principal-5" } as ReturnType<typeof import("@icp-sdk/core/principal").Principal.fromText>,
    uploadDate: BigInt(Date.now() - 90 * 24 * 60 * 60 * 1000) * BigInt(1000000),
    blob: new MockExternalBlob() as unknown as ExternalBlob,
  },
  {
    id: BigInt(6),
    name: "Department Budget Proposal.xlsx",
    description: "Budget proposal for the upcoming fiscal year including resource allocation.",
    fileSize: BigInt(384000),
    sectionId: BigInt(2),
    uploaderName: "David Brown",
    uploader: { toString: () => "principal-6" } as ReturnType<typeof import("@icp-sdk/core/principal").Principal.fromText>,
    uploadDate: BigInt(Date.now() - 3 * 24 * 60 * 60 * 1000) * BigInt(1000000),
    blob: new MockExternalBlob() as unknown as ExternalBlob,
  },
];

let mockDocuments = [...sampleDocuments];

export const mockBackend: backendInterface = {
  _immutableObjectStorageBlobsAreLive: async (_hashes) => [],
  _immutableObjectStorageBlobsToDelete: async () => [],
  _immutableObjectStorageConfirmBlobDeletion: async (_blobs) => undefined,
  _immutableObjectStorageCreateCertificate: async (_blobHash) => ({
    method: "mock",
    blob_hash: _blobHash,
  }),
  _immutableObjectStorageRefillCashier: async (_refillInfo) => ({}),
  _immutableObjectStorageUpdateGatewayPrincipals: async () => undefined,
  _initializeAccessControl: async () => undefined,

  assignCallerUserRole: async (_user, _role) => undefined,

  assignUserRole: async (_user, _role) => ({ __kind__: "ok", ok: null }),

  deleteDocument: async (id) => {
    mockDocuments = mockDocuments.filter((d) => d.id !== id);
    return true;
  },

  getCallerUserProfile: async () => ({ name: "Jane Smith" }),

  getCallerUserRole: async () => UserRole.user,

  getDocument: async (id) => {
    return mockDocuments.find((d) => d.id === id) ?? null;
  },

  getUserProfile: async (_user) => ({ name: "Jane Smith" }),

  isCallerAdmin: async () => false,

  listDocuments: async (filter) => {
    let docs = [...mockDocuments];
    if (filter.sectionId !== undefined && filter.sectionId !== null) {
      docs = docs.filter((d) => d.sectionId === filter.sectionId);
    }
    if (filter.keyword) {
      const kw = filter.keyword.toLowerCase();
      docs = docs.filter(
        (d) =>
          d.name.toLowerCase().includes(kw) ||
          d.description.toLowerCase().includes(kw),
      );
    }
    docs.sort((a, b) => {
      if (filter.sortField === SortField.Name) {
        return filter.sortOrder === SortOrder.Asc
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name);
      } else {
        const diff = Number(a.uploadDate - b.uploadDate);
        return filter.sortOrder === SortOrder.Asc ? diff : -diff;
      }
    });
    return docs;
  },

  listSections: async () => [...builtInSections, ...customSections],

  createSection: async (name, color) => {
    const duplicate = [...builtInSections, ...customSections].find(
      (s) => s.name.toLowerCase() === name.toLowerCase(),
    );
    if (duplicate) {
      return { __kind__: "err", err: "A section with this name already exists." };
    }
    const newSection: Section = {
      id: nextSectionId,
      name,
      color,
      isBuiltIn: false,
      owner: { toString: () => "principal-1" } as ReturnType<typeof import("@icp-sdk/core/principal").Principal.fromText>,
    };
    nextSectionId = nextSectionId + BigInt(1);
    customSections = [...customSections, newSection];
    return { __kind__: "ok", ok: newSection };
  },

  updateSection: async (id, name, color) => {
    const section = customSections.find((s) => s.id === id);
    if (!section) {
      return { __kind__: "err", err: "Section not found." };
    }
    const duplicate = [...builtInSections, ...customSections].find(
      (s) => s.id !== id && s.name.toLowerCase() === name.toLowerCase(),
    );
    if (duplicate) {
      return { __kind__: "err", err: "A section with this name already exists." };
    }
    const updated = { ...section, name, color };
    customSections = customSections.map((s) => (s.id === id ? updated : s));
    return { __kind__: "ok", ok: updated };
  },

  deleteSection: async (id) => {
    const section = customSections.find((s) => s.id === id);
    if (!section) {
      return { __kind__: "err", err: "Section not found." };
    }
    mockDocuments = mockDocuments.map((d) =>
      d.sectionId === id ? { ...d, sectionId: BigInt(2) } : d,
    );
    customSections = customSections.filter((s) => s.id !== id);
    return { __kind__: "ok", ok: null };
  },

  saveCallerUserProfile: async (_profile) => undefined,

  getAccentColour: async () => mockAccentColour,

  setAccentColour: async (colour) => {
    mockAccentColour = colour;
    return { __kind__: "ok", ok: null };
  },

  listUsers: async () => [
    {
      principal: { toString: () => "principal-1" } as ReturnType<typeof import("@icp-sdk/core/principal").Principal.fromText>,
      name: "Jane Smith",
      role: UserRole.admin,
    },
    {
      principal: { toString: () => "principal-2" } as ReturnType<typeof import("@icp-sdk/core/principal").Principal.fromText>,
      name: "Alice Johnson",
      role: UserRole.user,
    },
    {
      principal: { toString: () => "principal-3" } as ReturnType<typeof import("@icp-sdk/core/principal").Principal.fromText>,
      name: "Bob Williams",
      role: UserRole.user,
    },
  ],

  uploadDocument: async (input) => ({
    id: BigInt(Date.now()),
    name: input.name,
    description: input.description,
    fileSize: input.fileSize,
    sectionId: input.sectionId,
    uploaderName: "Jane Smith",
    uploader: { toString: () => "principal-1" } as ReturnType<typeof import("@icp-sdk/core/principal").Principal.fromText>,
    uploadDate: BigInt(Date.now()) * BigInt(1000000),
    blob: input.blob,
  }),

  listAuditLog: async () => [],

  getAdminLimit: async () => mockAdminLimit,

  setAdminLimit: async (newLimit) => {
    mockAdminLimit = newLimit;
    return { __kind__: "ok", ok: null };
  },
};
