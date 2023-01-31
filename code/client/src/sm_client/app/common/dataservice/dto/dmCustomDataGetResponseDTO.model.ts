import { BaseDTO } from '../dto/baseDTO.model';
import { DmCustomData } from '../domain/dmCustomData.model';
export interface DmCustomDataGetResponseDTO extends BaseDTO {
    customElementsData?: DmCustomData[];
}