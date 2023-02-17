import { DomainBase } from '../domain/domainBase.model';
export interface ChTypeToCause extends DomainBase {
    chTypeToCausePk?: number;
    chType?: string;
    causeCode?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
}