import { BaseDTO } from '../dto/baseDTO.model';
export interface PartGroupToCommonCriteriaResponseDTO extends BaseDTO {
    criteriaCode?: string;
    description?: string;
    critCodeOrder?: number;
    operationCode?: string;
    revisedBy?: string;
    dateRevised?: string;
    originatingBusinessUnit?: string;
    businessUnit?: string;
    warehouse?: string;
    ipPgrpToCritPk?: number;
}