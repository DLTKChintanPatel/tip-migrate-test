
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
}