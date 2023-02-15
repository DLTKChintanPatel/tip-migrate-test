import { BaseDTO } from '../dto/baseDTO.model';
import { RiCustomData } from '../domain/riCustomData.model';
export interface RiCustomDataGetResponseDTO extends BaseDTO {
    customElementsData?: RiCustomData[];
}