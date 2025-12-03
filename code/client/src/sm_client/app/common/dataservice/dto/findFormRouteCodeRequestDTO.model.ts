import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface FindFormRouteCodeRequestDTO extends BaseRequestDTO {
    routeCode?: string;
    routingNumber?: number;
    description?: string;
    routingRevision?: string;
    alternate?: string;
    hostOrganization?: string;
    orgRouteCode?: string;
    ncNumber?: string;
    routingType?: string;
    routingReleased?: string;
    hostManaged?: string;
    auditTrailRevision?: number;
    currentBusinessUnitOnly?: boolean;
    planNumber?: number;
    planRevision?: number;
    parentPlanNumber?: number;
    partNumber?: string;
    partRevision?: string;
    planApprovalStatus?: string;
}