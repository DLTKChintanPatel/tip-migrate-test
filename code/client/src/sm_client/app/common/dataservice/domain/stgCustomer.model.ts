import { StgMasterBase } from '../domain/StgMasterBase.model';
export interface StgCustomer extends StgMasterBase {
    customerId?: number;
    customerNumber?: string;
    customerName?: string;
    hostCustomerId?: string;
}