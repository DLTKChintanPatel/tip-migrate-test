import { BaseDTO } from '../dto/baseDTO.model';
import { GtCustomData } from '../domain/gtCustomData.model';
export interface GtCustomDataGetResponseDTO extends BaseDTO {
    customElementsData?: GtCustomData[];
}