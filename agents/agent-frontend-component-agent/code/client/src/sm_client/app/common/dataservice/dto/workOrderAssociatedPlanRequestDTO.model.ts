import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface WorkOrderAssociatedPlanRequestDTO extends BaseRequestDTO {
    partNumber?: string;
    partRevision?: string;
    alternate?: string;
    mrpRouteRev?: string;
    routeNumber?: number;
}