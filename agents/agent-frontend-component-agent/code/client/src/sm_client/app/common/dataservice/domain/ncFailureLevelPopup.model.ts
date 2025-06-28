import { DomainBase } from "./domainBase.model";

export interface NcFailureLevelPopup extends DomainBase {
    addAttachmentGrp?: number; 
    addCommentsMtsn?: number;
    addCommentsRevised?: string;
    businessUnit?: string;
    compLvlAttachmentGrp?: number;
    compLvlDateCode?: string;
    compLvlDefectCode?: string;
    compLvlFailureMtsn?: number;
    compLvlFailureRevised?: string;
    compLvlFaultCorrected?: string;
    compLvlPartNumber?: string;
    compLvlRefDesignator?: string;
    dateModified?: string; 
    lineNumber?: number;
    ncFailureLevelPopupPk?: number;
    ncLetter?: string;
    ncLetterOrd?: number;
    ncsn?: number;
    revision?: number;
    subLvlAttachmentGrp?: number;
    subLvlCauseCode?: string;
    subLvlDefectCode?: string;
    subLvlFailureMtsn?: number;
    subLvlFailureRevised?: string;
    subLvlPartNumber?: string;
    subLvlSerialNum?: string;
    whoModified?: string;
}