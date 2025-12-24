import { StgMasterBase } from '../domain/StgMasterBase.model';
export interface StgReceiverStock extends StgMasterBase {
    stgReceiverStockId?: number;
    receiverNum?: string;
    qtyStocked?: number;
}