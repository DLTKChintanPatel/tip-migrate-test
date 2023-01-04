import { DomainBase } from '../domain/domainBase.model';
export interface NcMultipleWorkOrders extends DomainBase {
    ncMultipleWorkOrdersPk?: number;
    ncsn?: number;
    workOrder?: string;
    businessUnit?: string;
    addedWoQty?: number;
}