
export interface WorkOrderManufacturingDTO {
    planNumber?: number;
    planRevision?: number;
    alternate?: string;
    planApprovalStatus?: string;
    priorPlanOnHold?: string;
    routingRevision?: string;  // TFS-2506375: Renamed from mrpRouteRev
    message?: string;
}