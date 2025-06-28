import { DomainBase } from '../domain/domainBase.model';
export interface IpMaster extends DomainBase {
    ipMasterPk?: number;
    partNumber?: string;
    operationCode?: string;
    rStatus?: string;
    businessUnit?: string;
}