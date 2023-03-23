import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { NcProgramToLogin } from '../domain/ncProgramToLogin.model';
export interface ProgramNcrApprovalRelSaveRequestDTO extends BaseRequestDTO {
    ncProgramToLoginRel?: NcProgramToLogin[];
    programCode?: string;
    oldRecordKey?: number;
}