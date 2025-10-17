import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface RoutingDataRequestDTO extends BaseRequestDTO {
    routeCode?: string;
    alternate?: string;
    mrpRouteRev?: string;
    routingRevision?: string;  // TFS-2506384: Added for Manufacturing Plan module
    routeRev?: number;
    routeNumber?: number;
    routingSequenceId?: number;
    planNumber?: number;
    planRevision?: number;
    launchExternalTypeList?: string[];
    ignoreRouteRev?: boolean;
}