import { BaseDTO } from '../dto/baseDTO.model';
export interface PurchasingDetailClauseCreateRequestDTO extends BaseDTO {
    rStatus?: string;
    businessUnit?: string;
    masterBusinessUnit?: string;
    loginId?: string;
    clauseCode?: string;
    poLine?: number;
    poNumber?: string;
    shipmentNum?: number;
    releaseNumber?: number;
}