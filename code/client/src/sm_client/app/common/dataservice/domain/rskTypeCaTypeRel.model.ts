import { DomainBase } from '../domain/domainBase.model';
export interface RskTypeCaTypeRel extends DomainBase {
    rskTypeCaTypeRelPk?: number;
    rskType?: string;
    caType?: string;
    riskImpact?: string;
    businessUnit?: string;
    revisedBy?: string;
    dateRevised?: Date;
    origBusinessUnit?: string;
}