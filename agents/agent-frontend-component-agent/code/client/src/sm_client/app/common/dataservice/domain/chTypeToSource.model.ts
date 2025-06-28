import { DomainBase } from '../domain/domainBase.model';
export interface ChTypeToSource extends DomainBase {
    chTypeToSourcePk?: number;
    chType?: string;
    sourceCode?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
}