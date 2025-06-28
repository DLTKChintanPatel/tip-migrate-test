import { BaseDTO } from '../dto/baseDTO.model';
import { PartStatusSaveResponseDTO } from '../dto/partStatusSaveResponseDTO.model';
export interface PartStatusMassUpdateResponseDTO extends BaseDTO {
    partStatusSaveResponseDTOList?: PartStatusSaveResponseDTO[];
}