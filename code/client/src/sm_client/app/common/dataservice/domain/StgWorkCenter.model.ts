import { StgMasterBase } from '../domain/StgMasterBase.model';
export interface StgWorkCenter extends StgMasterBase {
    workCenterId?: number;
    workCenter?: string;
    wcDesc?: string;
}