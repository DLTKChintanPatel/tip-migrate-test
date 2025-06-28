import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GLocationWorkCenterRel } from '../domain/gLocationWorkCenterRel.model';
export interface LocationWorkCenterRelSaveUpdateRequestDTO extends BaseRequestDTO {
    locateCode?: string;
    locationWorkCenterRelList?: GLocationWorkCenterRel[];
}