import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GLocationWorkCenterRel } from '../domain/gLocationWorkCenterRel.model';
export interface LocationWorkCenterRelDeleteRequestDTO extends BaseRequestDTO {
    locationWorkCenterRel?: GLocationWorkCenterRel;
}