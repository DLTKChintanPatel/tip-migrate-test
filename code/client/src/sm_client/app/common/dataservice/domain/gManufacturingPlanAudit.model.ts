import { DomainBase } from '../domain/domainBase.model';
export interface GManufacturingPlanAudit extends DomainBase {
    gManufacturingPlanAuditPk?: number;
    gManufacturingPlanPk?: number;
    planNumber?: number;
    planRevision?: number;
    partNumber?: string;
    partRevision?: string;
    priorPlanOnHold?: string;
    auditRevision?: number;
    rStatus?: string;
    changeCommentsMtsn?: number;
    changeCommentsAttachmentGrp?: number;
    planCommentsMtsn?: number;
    planCommentsAttachmentGrp?: number;
    businessUnit?: string;
    planApprovalStatus?: string;
    planningApprovalType?: string;
    planningType?: string;
    whoModified?: string;
    alternate?: string;
    dateModified?: string;
    approvalMtsn?: number;
    attachGrpAppr?: number;
    // TFS-2506384: Commented out old property - replaced by routingRevision
    // mrpRouteRev?: string;
    routingRevision?: string;  // TFS-2506384: New property name (renamed from mrpRouteRev)
    cmRecordPk?: number;
    cmNumber?: string;
    cmDateCreated?: string;
    cmStatus?: string;
    cmDateClosed?: string;
    shopFloorHeaderMtsn?: number;
    shopFloorHeaderAttachGrp?: number;
    shopFloorHeaderEnable?: string;
    routeNumber?: number;
}