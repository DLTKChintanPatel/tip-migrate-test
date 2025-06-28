import { BaseDTO } from '../dto/baseDTO.model';
export interface GtProgramToLoginResponseDTO extends BaseDTO {
    programCode?: string;
    loginid?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
    isNew?: boolean;
    firstname?: string;
    lastname?: string;
    gtProgramToLoginPk?: number;
}