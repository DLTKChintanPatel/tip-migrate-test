import { StgMasterBase } from '../domain/stgMasterBase.model';
export interface StgReceiverStock extends StgMasterBase {
    stgReceiverStockId?: number;
    receiverNum?: string;
    qtyStocked?: number;
}