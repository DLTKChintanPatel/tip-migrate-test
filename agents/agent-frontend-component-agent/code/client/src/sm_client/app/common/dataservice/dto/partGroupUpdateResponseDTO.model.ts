import { BaseDTO } from '../dto/baseDTO.model';
import { PartGroupDTO } from '../dto/partGroupDTO.model';
export interface PartGroupUpdateResponseDTO extends BaseDTO {
    partGroup?: PartGroupDTO;
}