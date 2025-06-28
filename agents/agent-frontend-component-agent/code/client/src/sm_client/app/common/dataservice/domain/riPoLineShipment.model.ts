import { DomainBase } from '../domain/domainBase.model';
export interface RiPoLineShipment extends DomainBase {
    businessUnit?: string;
    poNumber?: string;
    releaseNum?: number;
    poLine?: number;
    shipmentNum?: number;
    shipmentQty?: number;
    scheduleDate?: Date;
    dateMrpNeeded?: Date;
    dateOrgPromised?: Date;
}