import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ContractProgramRelDTO extends BaseRequestDTO {
    gcontractProgramRelPk?: number;
    contract?: string;
    programCode?: string;
    programDesc?: string;
    dateModified?: string;
    whoModified?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
}