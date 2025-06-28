
import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface IpProcessToCommonCriteriaRequestDTO extends BaseRequestDTO {
    processCode?: string;
    criteriaCode?: string;
    critCodeOrder?: number;
    operationCode?: string;
    businessUnit?: string;
    warehouse?: string;
    loginId?: string;
    isNew?: boolean;
    ipProcessToCritPk?: number;
    false?: boolean;
}