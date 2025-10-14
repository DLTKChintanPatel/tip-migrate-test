export class GManufacturingPlan {
    gManufacturingPlanPk?: number;
    planNumber?: any;
    planRevision?: any;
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
    cmDateCreated?: Date;
    cmStatus?: string;
    cmDateClosed?: Date;
    shopFloorHeaderMtsn?: number;
    shopFloorHeaderAttachGrp?: number;
    shopFloorHeaderEnable?: string;
    routeNumber?: number;
    routeCode?: any;
    priorPlanOnHoldValue? : any;
}
