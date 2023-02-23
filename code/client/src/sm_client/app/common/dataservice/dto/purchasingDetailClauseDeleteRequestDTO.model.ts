import { BaseDTO } from '../dto/baseDTO.model';
export interface PurchasingDetailClauseDeleteRequestDTO extends BaseDTO {
    rStatus?: string;
    businessUnit?: string;
    masterBusinessUnit?: string;
    loginId?: string;
    riPoLineItemClausePk?: number;
}