import { DomainBase } from '../domain/domainBase.model';
export interface AmCommToCrit extends DomainBase {
    amCommToCritPk?: number;
    commRefNum?: string;
    critCode?: string;
    critCodeOrder?: number;
    businessUnit?: string;
    origBusinessUnit?: string;
    critDesc?: string;
    whoModified?: string;
    dateModified?: string;
    rStatus?: string;
}