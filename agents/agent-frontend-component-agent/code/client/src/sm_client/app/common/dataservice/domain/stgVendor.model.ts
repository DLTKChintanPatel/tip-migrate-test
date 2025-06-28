import { StgMasterBase } from '../domain/stgMasterBase.model';
export interface StgVendor extends StgMasterBase {
    vnumber?: string;
    vname?: string;
    poYrToDateAmt?: number;
    pymntYrToDateAmt?: number;
    prevsYrPoTotalAmt?: number;
    parentVNumber?: string;
    subtierType?: string;
    vtype?: string;
    vendorId?: number;
}