import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ProgramLoginRelDTO extends BaseRequestDTO {
    ncProgramToLoginPk?: number;
    programCode?: string;
    loginid?: string;
    firstname?: string;
    lastname?: string;
    dateModified?: string;
    whoModified?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
}