import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  useAssignUserRole,
  useGetAdminLimit,
  useIsAdmin,
  useListAuditLog,
  useListUsers,
  useSetAdminLimit,
} from "@/hooks/useDocuments";
import { AuditAction, UserRole } from "@/types";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import {
  ClipboardList,
  Save,
  Settings2,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function shortenPrincipal(principal: string): string {
  if (principal.length <= 14) return principal;
  return `${principal.slice(0, 7)}…${principal.slice(-5)}`;
}

function formatTimestamp(ts: bigint): string {
  // Backend timestamps are in nanoseconds
  const ms = Number(ts / BigInt(1_000_000));
  return new Date(ms).toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function TableRowSkeleton({ cols }: { cols: number }) {
  return (
    <TableRow>
      {Array.from({ length: cols }, (_, i) => `sk-col-${i}`).map((k) => (
        <TableCell key={k}>
          <Skeleton className="h-4 w-full" />
        </TableCell>
      ))}
    </TableRow>
  );
}

// ─── Members Tab ──────────────────────────────────────────────────────────────

function MembersTab() {
  const { identity } = useInternetIdentity();
  const callerPrincipal = identity?.getPrincipal().toText() ?? null;
  const { data: users = [], isLoading } = useListUsers();
  const { data: adminLimit, isLoading: limitLoading } = useGetAdminLimit();
  const assignRole = useAssignUserRole();
  const setAdminLimit = useSetAdminLimit();

  const [limitInput, setLimitInput] = useState<string>("");
  const [limitDirty, setLimitDirty] = useState(false);

  const adminCount = users.filter((u) => u.role === UserRole.admin).length;
  const limit = adminLimit !== undefined ? Number(adminLimit) : null;
  const atLimit = limit !== null && adminCount >= limit;

  function handleToggleRole(principal: string, currentRole: UserRole) {
    const newRole =
      currentRole === UserRole.admin ? UserRole.user : UserRole.admin;
    const label =
      newRole === UserRole.admin ? "promoted to Admin" : "demoted to Member";

    assignRole.mutate(
      { principal, role: newRole },
      {
        onSuccess: () => toast.success(`Member ${label} successfully.`),
        onError: (err) =>
          toast.error(
            err instanceof Error ? err.message : "Failed to update role",
          ),
      },
    );
  }

  function handleSaveLimit() {
    const parsed = Number.parseInt(limitInput, 10);
    if (Number.isNaN(parsed) || parsed < 1) {
      toast.error("Admin limit must be a positive number.");
      return;
    }
    setAdminLimit.mutate(BigInt(parsed), {
      onSuccess: () => {
        toast.success("Admin limit updated.");
        setLimitDirty(false);
      },
      onError: (err) =>
        toast.error(
          err instanceof Error ? err.message : "Failed to update limit",
        ),
    });
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Admin count + limit summary */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm">
          <ShieldCheck className="h-4 w-4 text-primary" />
          {isLoading || limitLoading ? (
            <Skeleton className="h-4 w-20" />
          ) : (
            <span className="text-foreground font-medium">
              <span className="text-primary font-semibold">{adminCount}</span>
              {limit !== null && (
                <span className="text-muted-foreground"> / {limit}</span>
              )}
              <span className="ml-1 text-muted-foreground">
                admin{adminCount !== 1 ? "s" : ""}
              </span>
            </span>
          )}
        </div>
        {atLimit && (
          <span className="text-xs text-amber-600 dark:text-amber-400 font-medium">
            Admin limit reached — adjust below to add more.
          </span>
        )}
      </div>

      {/* Members table */}
      <div
        className="overflow-hidden rounded-xl border border-border bg-card shadow-subtle"
        data-ocid="members-table"
      >
        <Table>
          <TableHeader>
            <TableRow className="border-b border-border bg-muted/30 hover:bg-muted/30">
              <TableHead className="py-3 w-[40%]">Member</TableHead>
              <TableHead className="py-3">Principal</TableHead>
              <TableHead className="py-3">Role</TableHead>
              <TableHead className="py-3 w-36 text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array.from({ length: 5 }, (_, i) => `sk-${i}`).map((k) => (
                <TableRowSkeleton key={k} cols={4} />
              ))
            ) : users.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4}>
                  <div
                    className="flex flex-col items-center justify-center gap-4 py-20 text-center"
                    data-ocid="members-empty"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-background shadow-subtle">
                      <Users className="h-6 w-6 text-muted-foreground/60" />
                    </div>
                    <div>
                      <p className="font-display text-base font-semibold text-foreground">
                        No members yet
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Members will appear here once they sign in.
                      </p>
                    </div>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              users.map((user) => {
                const isLastAdmin =
                  user.role === UserRole.admin && adminCount === 1;
                const isSelf =
                  callerPrincipal !== null &&
                  callerPrincipal === user.principal;
                const wouldExceedLimit =
                  user.role !== UserRole.admin && atLimit;
                const displayName =
                  user.name.trim() || shortenPrincipal(user.principal);

                return (
                  <TableRow
                    key={user.principal}
                    className="transition-colors hover:bg-muted/30"
                    data-ocid={`member-row-${user.principal}`}
                  >
                    <TableCell>
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                          <span className="text-xs font-semibold text-primary">
                            {(user.name.trim() || user.principal)
                              .charAt(0)
                              .toUpperCase()}
                          </span>
                        </div>
                        <span className="truncate text-sm font-medium text-foreground">
                          {displayName}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="font-mono text-xs text-muted-foreground">
                        {shortenPrincipal(user.principal)}
                      </span>
                    </TableCell>
                    <TableCell>
                      {user.role === UserRole.admin ? (
                        <Badge
                          className="gap-1 text-[11px] font-semibold bg-primary/10 border border-primary/30 text-primary"
                          variant="outline"
                          data-ocid={`role-badge-admin-${user.principal}`}
                        >
                          <ShieldCheck className="h-3 w-3" />
                          Admin
                        </Badge>
                      ) : (
                        <Badge
                          variant="outline"
                          className="text-[11px] font-medium text-muted-foreground"
                          data-ocid={`role-badge-member-${user.principal}`}
                        >
                          Member
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      {user.role === UserRole.admin ? (
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-7 px-3 text-xs font-medium"
                          disabled={
                            isLastAdmin || isSelf || assignRole.isPending
                          }
                          title={
                            isLastAdmin
                              ? "Cannot remove the last admin"
                              : isSelf
                                ? "Cannot demote yourself"
                                : undefined
                          }
                          onClick={() =>
                            handleToggleRole(user.principal, user.role)
                          }
                          data-ocid={`remove-admin-btn-${user.principal}`}
                        >
                          Remove Admin
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-7 px-3 text-xs font-medium text-primary hover:bg-primary/10 hover:text-primary border-primary/30 disabled:opacity-50"
                          disabled={assignRole.isPending || wouldExceedLimit}
                          title={
                            wouldExceedLimit
                              ? `Admin limit reached (${limit}). Adjust the limit below.`
                              : undefined
                          }
                          onClick={() =>
                            handleToggleRole(user.principal, user.role)
                          }
                          data-ocid={`make-admin-btn-${user.principal}`}
                        >
                          Make Admin
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>

      {/* Admin limit settings */}
      <div
        className="rounded-xl border border-border bg-card p-5 shadow-subtle"
        data-ocid="admin-limit-settings"
      >
        <div className="flex items-center gap-2 mb-4">
          <Settings2 className="h-4 w-4 text-muted-foreground" />
          <h3 className="text-sm font-semibold text-foreground">Admin Limit</h3>
          <span className="text-xs text-muted-foreground">
            — maximum number of admins allowed
          </span>
        </div>
        <div className="flex items-center gap-3 max-w-xs">
          <div className="flex-1">
            <Label htmlFor="admin-limit-input" className="sr-only">
              Admin limit
            </Label>
            <Input
              id="admin-limit-input"
              type="number"
              min={1}
              placeholder={
                limitLoading
                  ? "Loading…"
                  : limit !== null
                    ? String(limit)
                    : "10"
              }
              value={
                limitDirty ? limitInput : limit !== null ? String(limit) : ""
              }
              onChange={(e) => {
                setLimitInput(e.target.value);
                setLimitDirty(true);
              }}
              className="h-9 text-sm"
              data-ocid="admin-limit-input"
            />
          </div>
          <Button
            size="sm"
            className="h-9 gap-1.5 px-4 text-xs font-medium"
            onClick={handleSaveLimit}
            disabled={setAdminLimit.isPending || !limitDirty}
            data-ocid="admin-limit-save-btn"
          >
            <Save className="h-3.5 w-3.5" />
            Save
          </Button>
        </div>
        {limit !== null && (
          <p className="mt-2 text-xs text-muted-foreground">
            Currently{" "}
            <span className="font-medium text-foreground">{adminCount}</span> of{" "}
            <span className="font-medium text-foreground">{limit}</span> admin
            {limit !== 1 ? "s" : ""} assigned.
          </p>
        )}
      </div>
    </div>
  );
}

// ─── Audit Log Tab ─────────────────────────────────────────────────────────────

function AuditLogTab() {
  const { data: log = [], isLoading } = useListAuditLog();
  const { data: users = [] } = useListUsers();

  function resolveName(principal: string): string {
    const found = users.find((u) => u.principal === principal);
    return found?.name?.trim() || shortenPrincipal(principal);
  }

  return (
    <div
      className="overflow-hidden rounded-xl border border-border bg-card shadow-subtle"
      data-ocid="audit-log-table"
    >
      <Table>
        <TableHeader>
          <TableRow className="border-b border-border bg-muted/30 hover:bg-muted/30">
            <TableHead className="py-3">Acting Admin</TableHead>
            <TableHead className="py-3">Affected Member</TableHead>
            <TableHead className="py-3">Action</TableHead>
            <TableHead className="py-3">Timestamp</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading ? (
            Array.from({ length: 4 }, (_, i) => `sk-${i}`).map((k) => (
              <TableRowSkeleton key={k} cols={4} />
            ))
          ) : log.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4}>
                <div
                  className="flex flex-col items-center justify-center gap-4 py-20 text-center"
                  data-ocid="audit-log-empty"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-background shadow-subtle">
                    <ClipboardList className="h-6 w-6 text-muted-foreground/60" />
                  </div>
                  <div>
                    <p className="font-display text-base font-semibold text-foreground">
                      No role changes yet
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Role change events will appear here once admins promote or
                      demote members.
                    </p>
                  </div>
                </div>
              </TableCell>
            </TableRow>
          ) : (
            log.map((entry) => {
              const actorName = resolveName(entry.actorPrincipal.toString());
              const targetName = resolveName(entry.targetPrincipal.toString());
              const isGrant = entry.action === AuditAction.GrantAdmin;

              return (
                <TableRow
                  key={entry.id.toString()}
                  className="transition-colors hover:bg-muted/30"
                  data-ocid={`audit-row-${entry.id}`}
                >
                  <TableCell>
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                        <span className="text-[10px] font-semibold text-primary">
                          {actorName.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <span className="truncate text-sm text-foreground">
                        {actorName}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-muted">
                        <span className="text-[10px] font-semibold text-muted-foreground">
                          {targetName.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <span className="truncate text-sm text-foreground">
                        {targetName}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    {isGrant ? (
                      <Badge
                        variant="outline"
                        className="gap-1 text-[11px] font-semibold bg-primary/10 border-primary/30 text-primary"
                        data-ocid={`audit-action-grant-${entry.id}`}
                      >
                        <ShieldCheck className="h-3 w-3" />
                        Promoted to Admin
                      </Badge>
                    ) : (
                      <Badge
                        variant="outline"
                        className="text-[11px] font-medium text-muted-foreground"
                        data-ocid={`audit-action-revoke-${entry.id}`}
                      >
                        Demoted from Admin
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    <span className="text-xs text-muted-foreground tabular-nums">
                      {formatTimestamp(entry.timestamp)}
                    </span>
                  </TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function MembersPage() {
  const isAdmin = useIsAdmin();
  const { data: users = [], isLoading } = useListUsers();

  if (!isAdmin) {
    return (
      <div
        className="flex flex-col items-center justify-center gap-4 py-24 text-center"
        data-ocid="access-denied"
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-card shadow-subtle">
          <ShieldCheck className="h-6 w-6 text-muted-foreground/60" />
        </div>
        <div>
          <p className="font-display text-base font-semibold text-foreground">
            Access denied
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Only administrators can view this page.
          </p>
        </div>
      </div>
    );
  }

  const adminCount = users.filter((u) => u.role === UserRole.admin).length;

  return (
    <div
      className="flex flex-col gap-6 animate-fade-up"
      data-ocid="members-page"
    >
      {/* Page header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="font-display text-xl font-semibold text-foreground">
              Members
            </h1>
            <span
              className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-semibold text-primary"
              data-ocid="admin-badge"
            >
              <ShieldCheck className="h-3 w-3" />
              Admin
            </span>
          </div>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {isLoading ? (
              <Skeleton className="h-4 w-32" />
            ) : (
              <>
                {users.length} member{users.length !== 1 ? "s" : ""} &mdash;{" "}
                {adminCount} admin{adminCount !== 1 ? "s" : ""}
              </>
            )}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="members" className="w-full" data-ocid="members-tabs">
        <TabsList className="mb-4 h-9">
          <TabsTrigger
            value="members"
            className="gap-1.5 text-xs font-medium"
            data-ocid="tab-members"
          >
            <Users className="h-3.5 w-3.5" />
            Members
          </TabsTrigger>
          <TabsTrigger
            value="audit-log"
            className="gap-1.5 text-xs font-medium"
            data-ocid="tab-audit-log"
          >
            <ClipboardList className="h-3.5 w-3.5" />
            Audit Log
          </TabsTrigger>
        </TabsList>

        <TabsContent value="members" className="mt-0">
          <MembersTab />
        </TabsContent>

        <TabsContent value="audit-log" className="mt-0">
          <AuditLogTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
