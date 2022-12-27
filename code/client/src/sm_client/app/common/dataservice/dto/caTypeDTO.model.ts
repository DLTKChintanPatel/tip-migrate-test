import { CaType } from '../domain/caType.model';
export interface CaTypeDTO extends CaType {
    caTypeCommentsText?: string;
    caTypeCommentsUpdated?: boolean;
    discrepancyDesc?: string;
    discrepancyDescTable?: string;
    followUpDesc?: string;
    followUpDescTable?: string;
}