import { DomainBase } from '../domain/domainBase.model';
export interface Ca6MPopup extends DomainBase {
    casn?: number;
    caLetter?: string;
    caLetterOrd?: number;
    primaryCause?: number;
    secondaryCause?: number;
    tertiaryCause?: number;
    whoModified?: string;
    dateModified?: string;
    businessUnit?: string;
    ca6MPopupPk?: number;
}