import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ProgramNcrApprovalRelDeleteRequestDTO extends BaseRequestDTO {
    ncProgramToLoginPk?: number;
    programCode?: string;
}