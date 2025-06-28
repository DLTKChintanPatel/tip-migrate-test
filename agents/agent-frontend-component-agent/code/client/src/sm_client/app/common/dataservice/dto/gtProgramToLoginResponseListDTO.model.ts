import { BaseDTO } from '../dto/baseDTO.model';
import { GtProgramToLoginResponseDTO } from '../dto/gtProgramToLoginResponseDTO.model';
export interface GtProgramToLoginResponseListDTO extends BaseDTO {
    gtProgramToLoginList?: GtProgramToLoginResponseDTO[];
}