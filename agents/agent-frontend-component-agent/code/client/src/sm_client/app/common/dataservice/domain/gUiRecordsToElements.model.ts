import { DomainBase } from '../domain/domainBase.model';
export interface GUiRecordsToElements extends DomainBase {
    guiCustomRecordsPk?: number;
    guiElementsPk?: number;
    isRequired?: string;
    isLocked?: string;
    canFlowOver?: string;
    screenName?: string;
    gUiElementsRevision?: number;
    canPrint?: string;
}