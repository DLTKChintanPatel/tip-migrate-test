import { DomainBase } from '../domain/domainBase.model';
export interface RskTypeRptTypeRel extends DomainBase {
    rskTypeRptTypeRelPk?: number;
    rskType?: string;
    reportSetupType?: string;
    businessUnit?: string;
    revisedBy?: string;
    dateRevised?: string;
    origBusinessUnit?: string;
}