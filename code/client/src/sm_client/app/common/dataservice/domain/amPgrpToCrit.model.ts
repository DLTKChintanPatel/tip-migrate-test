import { DomainBase } from '../domain/domainBase.model';
export interface AmPgrpToCrit extends DomainBase {
    amPgrpToCritPk?: number;
    partGroup?: string;
    critCode?: string;
    critCodeOrder?: number;
    businessUnit?: string;
    origBusinessUnit?: string;
    rStatus?: string;
    whoModified?: string;
    dateModified?: string;
    critDesc?: string;
}