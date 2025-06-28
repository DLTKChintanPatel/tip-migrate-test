import { BaseDTO } from '../dto/baseDTO.model';
import { CaAssociatedPartsDTO } from '../dto/caAssociatedPartsDTO.model';
export interface CaAssociatedPartsListResponseDTO extends BaseDTO {
    caAssociatedPartsList?: CaAssociatedPartsDTO[];
}