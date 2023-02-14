import { DomainBase } from '../domain/domainBase.model';
export interface ChTypeToProgramCode extends DomainBase {
    chTypeToProgramCodePk?: number;
    chType?: string;
    programCode?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
}