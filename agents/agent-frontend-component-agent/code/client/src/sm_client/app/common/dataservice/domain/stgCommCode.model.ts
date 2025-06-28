import { StgMasterBase } from '../domain/stgMasterBase.model';
export interface StgCommCode extends StgMasterBase {
    commCodeId?: number;
    commRefNum?: string;
    commDesc?: string;
}