
export interface SaveAuditRequestDTO {
    loginId?: string;
    businessUnit?: string;
    amSn?: number;
    inspMtsn?: number;
    auditRemarksText?: string;
    attachmentGrp?: number;
    memoChanged?: boolean;
    passFailCode?: string;
    auditPerformedBy?: string;
    // Issue 2407204: Optimistic Locking Version Control
    version?: number;
}