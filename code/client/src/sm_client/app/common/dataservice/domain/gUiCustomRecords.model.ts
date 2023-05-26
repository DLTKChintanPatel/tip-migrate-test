import { DomainBase } from '../domain/domainBase.model';
export interface GUiCustomRecords extends DomainBase {
    guiCustomRecordsPk?: number;
    revision?: number;
    whoModified?: string;
    dateModified?: string;
    rstatus?: string;
    moduleName?: string;
    moduleFk?: number;
    moduleRev?: number;
    enableCustomDataCapture?: string;
    printLabel?: string;
    labelHeader?: string;
}