import { BaseDTO } from '../dto/baseDTO.model';
export interface IpProcessToCommonCriteriaResponseDTO extends BaseDTO {
    criteriaCode?: string;
    description?: string;
    critCodeOrder?: number;
    operationCode?: string;
    revisedBy?: string;
    dateRevised?: string;
    originatingBusinessUnit?: string;
    businessUnit?: string;
    warehouse?: string;
    ipProcessToCritPk?: number;
}