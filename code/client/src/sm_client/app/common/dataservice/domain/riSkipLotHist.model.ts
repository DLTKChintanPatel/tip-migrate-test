import { DomainBase } from '../domain/domainBase.model';
export interface RiSkipLotHist extends DomainBase {
    riSkipLotHistPk?: number;
    partNumber?: string;
    partRevision?: string;
    supplier?: string;
    manufacturer?: string;
    businessUnit?: string;
    whoModified?: string;
    dateModified?: string;
    revision?: number;
    useAsSkipLot?: string;
    lotsSkipped?: number;
    skipFrequency?: number;
    overrideDays?: number;
    qualLotsReq?: number;
    qualLotsCompl?: number;
    lastSkipDate?: Date;
    lastSkipSn?: number;
    lastInspection?: string;
    allowSkipLotTmpl?: string;
    skipChngReason?: string;
    siteCode?: string;
}