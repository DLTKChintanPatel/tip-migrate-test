import { NcFailureLevelPopup } from '../domain/ncFailureLevelPopup.model';
export interface NcFailureLevelPopupDTO extends NcFailureLevelPopup {
    letterAndLine?: string;
    compLvlDefectCodeDesc?: string;
    subLvlCauseCodeDesc?: string;
    subLvlDefectCodeDesc?: string;
    subLvlFailureDesc?: string;
    compLvlFailureDesc?: string;
    additionalCommentText?: string;
    compLvlfaultCorrectedDesc?: string;
    dateRevisedStringForReport?: string;
    unitLevelFailureComment?: string;
}