import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface WorkOrderAssociatedPlanRequestDTO extends BaseRequestDTO {
    partNumber?: string;
    partRevision?: string;
    alternate?: string;
    routingRevision?: string;  // TFS-2506375: Renamed from mrpRouteRev
    routeNumber?: number;
}