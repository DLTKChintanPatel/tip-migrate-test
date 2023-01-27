import { BaseDTO } from '../dto/baseDTO.model';
export interface PartGroupToCommonCriteriaRequestDTO extends BaseDTO {
    partGroup?: string;
    criteriaCode?: string;
    critCodeOrder?: number;
    operationCode?: string;
    businessUnit?: string;
    warehouse?: string;
    loginId?: string;
    rStatus?: boolean;
    isNew?: boolean;
    ipPgrpToCritPk?: number;
    queryLbu?: boolean;
}