import { BaseDTO } from '../dto/baseDTO.model';
export interface PurchasingDetailClauseListRequestDTO extends BaseDTO {
    rStatus?: string;
    businessUnit?: string;
    masterBusinessUnit?: string;
    loginId?: string;
}