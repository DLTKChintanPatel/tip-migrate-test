import { StgMasterBase } from '../domain/stgMasterBase.model';
export interface StgReceiverDates extends StgMasterBase {
    stgReceiverDatesId?: number;
    receiverNum?: string;
    businessUnit?: string;
    dateOrgPromised?: Date;
    scheduleDate?: Date;
    lotQty?: number;
    rStatus?: string;
    shipmentNum?: number;
}