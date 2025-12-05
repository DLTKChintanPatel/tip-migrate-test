import { StgCommon } from '../domain/StgCommon.model';
export interface StgAslStatus extends StgCommon {
    statusCode?: string;
    supplierStatus?: string;
    statusDescription?: string;
}