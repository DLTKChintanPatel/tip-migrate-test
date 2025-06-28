import { BaseDTO } from '../dto/baseDTO.model';
import { ProjectProgramRelDTO } from '../dto/projectProgramRelDTO.model';
export interface ProjectProgramDataResponseDTO extends BaseDTO {
    projectProgramData?: ProjectProgramRelDTO[];
}