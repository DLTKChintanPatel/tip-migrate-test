import { BaseDTO } from '../dto/baseDTO.model';
import { RiMaster } from '../domain/riMaster.model';
export interface RiMasterResponseDTO extends BaseDTO {
    riMaster?: RiMaster;
}