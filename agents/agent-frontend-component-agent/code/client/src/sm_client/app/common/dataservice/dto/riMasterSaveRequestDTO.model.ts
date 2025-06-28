import { RequestDTO } from '../dto/requestDTO.model';
import { RiMaster } from '../domain/riMaster.model';
export interface RiMasterSaveRequestDTO extends RequestDTO {
    riMaster?: RiMaster;
}