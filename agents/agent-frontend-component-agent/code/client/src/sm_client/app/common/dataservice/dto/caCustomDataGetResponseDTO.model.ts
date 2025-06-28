import { BaseDTO } from '../dto/baseDTO.model';
import { CaCustomData } from '../domain/caCustomData.model';
export interface CaCustomDataGetResponseDTO extends BaseDTO {
    customElementsData?: CaCustomData[];
}