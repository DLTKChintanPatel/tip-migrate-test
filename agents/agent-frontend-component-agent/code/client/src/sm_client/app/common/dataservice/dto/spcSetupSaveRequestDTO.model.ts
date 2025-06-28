import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { SpcSetupDTO } from '../dto/spcSetupDTO.model';
export interface SpcSetupSaveRequestDTO extends BaseRequestDTO {
    spcSetup?: SpcSetupDTO;
}