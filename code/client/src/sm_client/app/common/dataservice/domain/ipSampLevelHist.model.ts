import { DomainBase } from '../domain/domainBase.model';
export interface IpSampLevelHist extends DomainBase {
    planCode?: string;
    currLevel?: string;
    prevLevel?: string;
    changeDirection?: string;
    changeId?: string;
    changeDate?: string;
    changeSource?: string;
    changeReason?: string;
    currLvlRev?: number;
    useAsSamp?: string;
    rStatus?: string;
    ncStartDate?: string;
    ipStartDate?: string;
    scrStartDate?: string;
    businessUnit?: string;
    discontinue?: string;
    changeEvent?: string;
    ipMasterPk?: number;
    ipsn?: number;
}