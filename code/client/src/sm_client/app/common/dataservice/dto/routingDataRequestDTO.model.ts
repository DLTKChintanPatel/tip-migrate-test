import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface RoutingDataRequestDTO extends BaseRequestDTO {
    routeCode?: string;
    alternate?: string;
    mrpRouteRev?: string;
    routingRevision?: string;  // TFS-2506384: Added for Manufacturing Plan module
    auditTrailRevision?: number;  // TFS-2506384: Changed from routeRev
    routeNumber?: number;
    routingSequenceId?: number;
    planNumber?: number;
    planRevision?: number;
    launchExternalTypeList?: string[];
    ignoreRouteRev?: boolean;
}