import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface RoutingDataRequestDTO extends BaseRequestDTO {
    routeCode?: string;
    alternate?: string;
    mrpRouteRev?: string;
    routeRev?: number;
    routeNumber?: number;
    routingSequenceId?: number;
    planNumber?: number;
    planRevision?: number;
    launchExternalTypeList?: string[];
    ignoreRouteRev?: boolean;
}