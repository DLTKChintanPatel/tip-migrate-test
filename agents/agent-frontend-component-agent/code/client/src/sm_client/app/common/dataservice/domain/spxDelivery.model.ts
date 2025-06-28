import { SpDelivery } from '../domain/spDelivery.model';
export interface SpxDelivery extends SpDelivery {
    qtyOrdered?: number;
    qtyOutstanding?: number;
    resultOutstanding?: number;
}