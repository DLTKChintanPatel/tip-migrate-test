import { DomainBase } from '../domain/domainBase.model';
export interface SrReceiver extends DomainBase {
    srReceiverPk?: number;
    receiverNum?: string;
    lotQty?: number;
    scheduleDate?: string;
    dateOrgPromised?: string;
    commRefNum?: string;
    rstatus?: string;
    srReceiverId?: number;
    businessUnit?: string;
    hostOrderNumber?: string;
    combined?: string;
    shipmentNum?: number;
    quantityDelivered?: number;
    qtyOpen?: number;
    qtyAccepted?: number;
    qtyRejected?: number;
    qtyScrap?: number;
    qtyMrb?: number;
    qtyDestroyed?: number;
}