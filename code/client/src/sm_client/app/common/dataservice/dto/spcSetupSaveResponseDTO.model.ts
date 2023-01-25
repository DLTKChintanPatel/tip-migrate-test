import { BaseDTO } from '../dto/baseDTO.model';
import { SpcSetupDTO } from '../dto/spcSetupDTO.model';
export interface SpcSetupSaveResponseDTO extends BaseDTO {
    spcSetup?: SpcSetupDTO;
}