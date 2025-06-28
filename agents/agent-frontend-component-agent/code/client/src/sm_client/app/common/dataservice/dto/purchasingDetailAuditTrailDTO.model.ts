import { BaseDTO } from '../dto/baseDTO.model';
export interface PurchasingDetailAuditTrailDTO extends BaseDTO {
    revision?: number;
    revisedBy?: string;
    dateRevised?: string;
    routeCode?: string;
    planningStatus?: string;
    inspRequired?: string;
}