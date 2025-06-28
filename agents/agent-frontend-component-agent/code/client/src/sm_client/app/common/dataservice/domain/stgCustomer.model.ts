import { StgMasterBase } from '../domain/stgMasterBase.model';
export interface StgCustomer extends StgMasterBase {
    customerId?: number;
    customerNumber?: string;
    customerName?: string;
    hostCustomerId?: string;
}