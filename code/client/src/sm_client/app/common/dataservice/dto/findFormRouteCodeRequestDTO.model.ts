import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface FindFormRouteCodeRequestDTO extends BaseRequestDTO {
    routeCode?: string;
    routingNumber?: number;
    description?: string;
    mrpRevision?: string;
    alternate?: string;
    hostOrganization?: string;
    orgRouteCode?: string;
    ncNumber?: string;
    routingType?: string;
    routingReleased?: string;
    routeRev?: number;
    currentBusinessUnitOnly?: boolean;
    planNumber?: number;
    planRevision?: number;
    parentPlanNumber?: number;
    partNumber?: string;
    partRevision?: string;
    planApprovalStatus?: string;
}