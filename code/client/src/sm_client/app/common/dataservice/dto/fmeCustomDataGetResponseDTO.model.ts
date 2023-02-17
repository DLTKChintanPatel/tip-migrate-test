import { BaseDTO } from '../dto/baseDTO.model';
import { FmeCustomData } from '../domain/fmeCustomData.model';
export interface FmeCustomDataGetResponseDTO extends BaseDTO {
    customElementsData?: FmeCustomData[];
}