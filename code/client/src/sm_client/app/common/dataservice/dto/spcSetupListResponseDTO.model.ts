import { BaseDTO } from '../dto/baseDTO.model';
import { SpcSetupDTO } from '../dto/spcSetupDTO.model';
export interface SpcSetupListResponseDTO extends BaseDTO {
    spcSetupList?: SpcSetupDTO[];
}