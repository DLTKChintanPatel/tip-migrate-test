import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GProgramProjectRel } from '../domain/gProgramProjectRel.model';
export interface ProgramProjectRelSaveRequestDTO extends BaseRequestDTO {
    gProgramProjectRel?: GProgramProjectRel[];
    programCode?: string;
    oldRecordKey?: number;
}