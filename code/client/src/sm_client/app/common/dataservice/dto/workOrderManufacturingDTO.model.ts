
export interface WorkOrderManufacturingDTO {
    planNumber?: number;
    planRevision?: number;
    alternate?: string;
    planApprovalStatus?: string;
    priorPlanOnHold?: string;
    mrpRouteRev?: string;
    message?: string;
}