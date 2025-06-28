import { StgCommon } from '../domain/stgCommon.model';
export interface StgAslStatus extends StgCommon {
    statusCode?: string;
    supplierStatus?: string;
    statusDescription?: string;
}