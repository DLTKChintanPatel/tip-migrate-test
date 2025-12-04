import { StgMasterBase } from '../domain/StgMasterBase.model';
export interface StgCommCode extends StgMasterBase {
    commCodeId?: number;
    commRefNum?: string;
    commDesc?: string;
}