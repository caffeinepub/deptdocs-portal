import { useActor as useCaffeineActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import { SortField, SortOrder, UserRole } from "../backend";
import type {
  Document,
  DocumentInput,
  ListDocumentsFilter,
  Section,
} from "../backend";

export interface UserProfile {
  name: string;
}

function useBackendActor() {
  return useCaffeineActor(createActor);
}

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useBackendActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ["currentUserProfile"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error("Actor not available");
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["currentUserProfile"] });
    },
  });
}

/** Returns the caller's UserRole. Defaults to `user` while loading. */
export function useCallerUserRole() {
  const { actor, isFetching: actorFetching } = useBackendActor();

  return useQuery<UserRole>({
    queryKey: ["callerUserRole"],
    queryFn: async () => {
      if (!actor) return UserRole.user;
      return actor.getCallerUserRole();
    },
    enabled: !!actor && !actorFetching,
    staleTime: 60_000,
  });
}

/** Convenience boolean: true when the caller is an admin. */
export function useIsAdmin(): boolean {
  const { data } = useCallerUserRole();
  return data === UserRole.admin;
}

export function useListSections() {
  const { actor, isFetching: actorFetching } = useBackendActor();

  return useQuery<Section[]>({
    queryKey: ["sections"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listSections();
    },
    enabled: !!actor && !actorFetching,
    staleTime: 30_000,
  });
}

export function useCreateSection() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ name, color }: { name: string; color: string }) => {
      if (!actor) throw new Error("Actor not available");
      const result = await actor.createSection(name, color);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["sections"] });
    },
  });
}

export function useUpdateSection() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      name,
      color,
    }: {
      id: bigint;
      name: string;
      color: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      const result = await actor.updateSection(id, name, color);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["sections"] });
    },
  });
}

export function useDeleteSection() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not available");
      const result = await actor.deleteSection(id);
      if (result.__kind__ === "err") throw new Error(result.err);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["sections"] });
      queryClient.invalidateQueries({ queryKey: ["documents"] });
    },
  });
}

export function useListDocuments(filter?: Partial<ListDocumentsFilter>) {
  const { actor, isFetching: actorFetching } = useBackendActor();

  return useQuery<Document[]>({
    queryKey: ["documents", filter],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listDocuments({
        sortField: filter?.sortField ?? SortField.UploadDate,
        sortOrder: filter?.sortOrder ?? SortOrder.Desc,
        sectionId: filter?.sectionId,
        keyword: filter?.keyword,
      });
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useDocumentCounts() {
  const { data: all } = useListDocuments();
  const { data: sections } = useListSections();

  const counts: Record<string, number> = { All: all?.length ?? 0 };

  if (sections) {
    for (const s of sections) {
      counts[s.id.toString()] = 0;
    }
  }

  if (all) {
    for (const doc of all) {
      const key = doc.sectionId.toString();
      counts[key] = (counts[key] ?? 0) + 1;
    }
  }

  return counts;
}

export function useGetDocument(id: bigint | undefined) {
  const { actor, isFetching: actorFetching } = useBackendActor();

  return useQuery<Document | null>({
    queryKey: ["document", id?.toString()],
    queryFn: async () => {
      if (!actor || id === undefined) return null;
      return actor.getDocument(id);
    },
    enabled: !!actor && !actorFetching && id !== undefined,
  });
}

export function useUploadDocument() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: DocumentInput) => {
      if (!actor) throw new Error("Actor not available");
      return actor.uploadDocument(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["documents"] });
    },
  });
}

export function useDeleteDocument() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteDocument(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["documents"] });
    },
  });
}

/** Fetches the admin-set accent colour from the backend. */
export function useAccentColour() {
  const { actor, isFetching: actorFetching } = useBackendActor();

  return useQuery<string>({
    queryKey: ["accentColour"],
    queryFn: async () => {
      if (!actor) return "indigo";
      return actor.getAccentColour();
    },
    enabled: !!actor && !actorFetching,
    staleTime: 5 * 60_000,
  });
}

/** Mutation to update the system accent colour (admin only). */
export function useSetAccentColour() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (colour: string) => {
      if (!actor) throw new Error("Actor not available");
      const result = await actor.setAccentColour(colour);
      if (result.__kind__ === "err") throw new Error(result.err);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["accentColour"] });
    },
  });
}
