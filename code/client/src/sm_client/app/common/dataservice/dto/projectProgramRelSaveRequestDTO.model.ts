import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GProjectProgramRel } from '../domain/gProjectProgramRel.model';
export interface ProjectProgramRelSaveRequestDTO extends BaseRequestDTO {
    gProjectProgramRel?: GProjectProgramRel[];
    project?: string;
    oldRecordKey?: number;
}