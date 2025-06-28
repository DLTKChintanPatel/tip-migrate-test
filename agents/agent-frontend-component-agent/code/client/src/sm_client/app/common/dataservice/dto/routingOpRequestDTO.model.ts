import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface RoutingOpRequestDTO extends BaseRequestDTO {
    planNumber?: number|string;
    planRevision?: number | string;
}