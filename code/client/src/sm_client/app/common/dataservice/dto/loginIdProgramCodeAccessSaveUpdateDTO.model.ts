import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface LoginIdProgramCodeAccessSaveUpdateDTO extends BaseRequestDTO {
    loginId?: string;
    programCode?: string;
    gProgramCodeRelPk?: number;
}