import { DomainBase } from '../domain/domainBase.model';
export interface CaStdLines extends DomainBase {
    caStdLinesPk?: number;
    messagenum?: string;
    standMessMtsn?: number;
    businessUnit?: string;
    attachmentGrp?: number;
    attachmentGrpTemplate?: number;
    rstatus?: string;
}