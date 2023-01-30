import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { CaAssociatedPartsDTO } from '../dto/caAssociatedPartsDTO.model';
export interface CaAssociatedPartsRequestDTO extends BaseRequestDTO {
    caAssociatedPartsDTO?: CaAssociatedPartsDTO;
}