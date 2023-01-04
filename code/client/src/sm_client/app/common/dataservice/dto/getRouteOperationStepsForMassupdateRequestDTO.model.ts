import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface GetRouteOperationStepsForMassUpdateRequestDTO extends BaseRequestDTO {
    routeCode?: string;
    routeRev?: number;
    routeNumber?: number;
    routingSequenceId?: number;
    planNumber?: number;
    planRevision?: number;
    mrpRouteRev?: string;
    alternate?: string;
    launchExternalTypeList?: string[];
}