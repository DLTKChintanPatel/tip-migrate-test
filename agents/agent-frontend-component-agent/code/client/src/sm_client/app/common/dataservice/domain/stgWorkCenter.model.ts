import { StgMasterBase } from '../domain/stgMasterBase.model';
export interface StgWorkCenter extends StgMasterBase {
    workCenterId?: number;
    workCenter?: string;
    wcDesc?: string;
}