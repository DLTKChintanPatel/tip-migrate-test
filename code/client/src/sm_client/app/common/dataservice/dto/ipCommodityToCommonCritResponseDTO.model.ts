import { BaseDTO } from '../dto/baseDTO.model';
export interface IpCommodityToCommonCritResponseDTO extends BaseDTO {
    commRefNum?: string;
    critCode?: string;
    description?: string;
    critCodeOrder?: number;
    operationCode?: string;
    revisedBy?: string;
    dateRevised?: string;
    originatingBusinessUnit?: string;
    businessUnit?: string;
    warehouse?: string;
    ipCommToCritPk?: number;
}