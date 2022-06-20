import { BaseDTO } from "./baseDTO.model";
import { FindFormPartCriticalityResponseDTO } from './findFormPartCriticalityResponseDTO.model';

export interface FindFormPartCriticalityListResponseDTO extends BaseDTO {
    partCriticalityList?: (FindFormPartCriticalityResponseDTO)[];
}