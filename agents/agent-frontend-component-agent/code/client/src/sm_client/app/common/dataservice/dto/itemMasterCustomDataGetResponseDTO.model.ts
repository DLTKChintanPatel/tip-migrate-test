import { BaseDTO } from '../dto/baseDTO.model';
import { ImCustomData } from '../domain/imCustomData.model';
export interface ItemMasterCustomDataGetResponseDTO extends BaseDTO {
    customElementsData?: ImCustomData[];
}