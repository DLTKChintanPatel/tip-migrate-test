import { DomainBase } from '../domain/domainBase.model';
export interface IpPgrpToCrit extends DomainBase {
    partGroup?: string;
    critCode?: string;
    critCodeOrder?: number;
    operationCode?: string;
    businessUnit?: string;
    ipPgrpToCritPk?: number;
    warehouse?: string;
    revisedBy?: string;
    dateRevised?: string;
    rStatus?: string;
    description?: string;
    originatingBusinessUnit?: string;
}