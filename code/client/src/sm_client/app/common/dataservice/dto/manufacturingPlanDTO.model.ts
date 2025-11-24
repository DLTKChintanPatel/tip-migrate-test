
export interface ManufacturingPlanDTO {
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
    dateModified?: any;
    alternate?: string;
    latestPlanRevision?: number;
    routingRevision?: string;  // TFS-2506384: New property name (renamed from mrpRouteRev)
    cmRecordPk?: number;
    shopFloorHeaderMtsn?: number;
    shopFloorHeaderAttachGrp?: number;
    shopFloorHeaderEnable?: string;
    routeNumber?: number;
    partDesc?: string;
    partPlanner?: string;
    partGroup?: string;
    prodGroup?: string;
    modelNumber?: string;
    commRefNum?: string;
    msdsNumber?: string;
    routeCode?: string;
    routeNumberOfRouteCode?: number;
    cmNumber?: string;
    cmDateCreated?: string;
    cmStatus?: string;
    cmDateClosed?: string;
    priorPlanOnHoldValue?: boolean;
    attachGrpAppr?: number;
    approvalMtsn?: number;
}