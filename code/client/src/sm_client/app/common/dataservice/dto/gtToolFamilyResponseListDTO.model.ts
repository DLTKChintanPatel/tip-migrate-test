import { BaseDTO } from './baseDTO.model';
import { GtToolFamilyResponseDTO } from './gtToolFamilyResponseDTO.model';


export interface GtToolFamilyResponseListDTO extends BaseDTO {
    gtToolFamilyResponseList?: GtToolFamilyResponseDTO[];
}