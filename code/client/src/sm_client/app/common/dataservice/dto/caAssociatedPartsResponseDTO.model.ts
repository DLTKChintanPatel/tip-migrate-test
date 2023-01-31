import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { CaAssociatedPartsDTO } from '../dto/caAssociatedPartsDTO.model';
export interface CaAssociatedPartsResponseDTO extends BaseRequestDTO {
    caAssociatedPartsDTO?: CaAssociatedPartsDTO;
}