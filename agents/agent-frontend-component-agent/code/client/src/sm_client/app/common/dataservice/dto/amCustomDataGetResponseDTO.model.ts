import { BaseDTO } from '../dto/baseDTO.model';
import { AmCustomData } from '../domain/amCustomData.model';
export interface AmCustomDataGetResponseDTO extends BaseDTO {
    customElementsData?: AmCustomData[];
}