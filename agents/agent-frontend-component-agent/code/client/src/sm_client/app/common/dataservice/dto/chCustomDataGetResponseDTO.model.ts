import { BaseDTO } from '../dto/baseDTO.model';
import { ChCustomData } from '../domain/chCustomData.model';
export interface ChCustomDataGetResponseDTO extends BaseDTO {
    customElementsData?: ChCustomData[];
}