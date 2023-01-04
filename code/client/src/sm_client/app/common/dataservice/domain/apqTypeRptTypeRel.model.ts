import { DomainBase } from '../domain/domainBase.model';
export interface ApqTypeRptTypeRel extends DomainBase {
    apqTypeRptTypeRelPk?: number;
    apqType?: string;
    apqRptType?: string;
    businessUnit?: string;
}