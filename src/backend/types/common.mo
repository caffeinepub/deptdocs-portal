module {
  public type Timestamp = Int;
  public type DocumentId = Nat;

  public type AuditAction = { #GrantAdmin; #RevokeAdmin };

  public type AuditLogEntry = {
    id : Nat;
    actorPrincipal : Principal;
    targetPrincipal : Principal;
    action : AuditAction;
    timestamp : Timestamp;
  };
};
