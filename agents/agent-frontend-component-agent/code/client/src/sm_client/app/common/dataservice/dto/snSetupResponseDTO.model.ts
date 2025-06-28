import { BaseDTO } from '../dto/baseDTO.model';
import { SnSetupDTO } from '../dto/snSetupDTO.model';
export interface snSetupResponseDTO extends BaseDTO {
    snSetup?: SnSetupDTO;
}
