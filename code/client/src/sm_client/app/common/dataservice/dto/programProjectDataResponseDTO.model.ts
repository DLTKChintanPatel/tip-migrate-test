import { BaseDTO } from '../dto/baseDTO.model';
import { ProgramProjectRelDTO } from '../dto/programProjectRelDTO.model';
export interface ProgramProjectDataResponseDTO extends BaseDTO {
    programProjectData?: ProgramProjectRelDTO[];
}