import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ProjectProgramRelDeleteRequestDTO extends BaseRequestDTO {
    gprojectProgramRelPk?: number;
    project?: string;
}