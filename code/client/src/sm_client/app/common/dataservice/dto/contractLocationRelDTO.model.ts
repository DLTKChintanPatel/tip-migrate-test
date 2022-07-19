import { BaseRequestDTO } from './baseRequestDTO.model';

export interface ContractLocationRelDTO extends BaseRequestDTO {
    gcontractLocationRelPk?: number;
    contract?: string;
    locateCode?: string;
    locateCodeDesc?: string;
    dateModified?: string;
    whoModified?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
}