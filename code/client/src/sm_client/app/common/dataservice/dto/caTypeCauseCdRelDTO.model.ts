import { DomainBase } from '../domain/domainBase.model';
export interface CaTypeCauseCdRelDTO extends DomainBase {
    caTypeCcCdRelPk?: number;
    caType?: string;
    causeCode?: string;
    causeLongDesc?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
}