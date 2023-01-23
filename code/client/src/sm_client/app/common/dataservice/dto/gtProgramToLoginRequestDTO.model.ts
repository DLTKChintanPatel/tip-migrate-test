import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GtProgramToLoginRequestDTO extends BaseRequestDTO {
    programCode?: string;
    loginid?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
    gtProgramToLoginPk?: number;
    isNew?: boolean;
}