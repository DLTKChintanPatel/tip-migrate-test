import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface GetRouteOperationStepsForMassUpdateRequestDTO extends BaseRequestDTO {
    routeCode?: string;
    auditTrailRevision?: number;
    routeNumber?: number;
    routingSequenceId?: number;
    planNumber?: number;
    planRevision?: number;
    routingRevision?: string;
    alternate?: string;
    launchExternalTypeList?: string[];
}