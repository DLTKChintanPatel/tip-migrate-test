import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GtProgramToLoginRequestDTO } from '../dto/gtProgramToLoginRequestDTO.model';
export interface GtProgramToLoginRequestListDTO extends BaseRequestDTO {
    gtProgramToLoginRequest?: GtProgramToLoginRequestDTO[];
    programCode?: string;
}