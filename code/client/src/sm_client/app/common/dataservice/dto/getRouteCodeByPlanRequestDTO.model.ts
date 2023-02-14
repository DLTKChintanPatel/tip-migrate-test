import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GetRouteCodeByPlanRequestDTO extends BaseRequestDTO {
    planNumber?: number;
    planRevision?: number;
    routeCode?: string;
}