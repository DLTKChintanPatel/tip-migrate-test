import { BaseDTO } from '../dto/baseDTO.model';
import { SrCustomData } from '../domain/srCustomData.model';
export interface SrCustomDataGetResponseDTO extends BaseDTO {
    customElementsData?: SrCustomData[];
}