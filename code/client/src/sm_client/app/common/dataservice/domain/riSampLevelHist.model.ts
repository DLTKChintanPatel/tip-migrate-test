import { DomainBase } from '../domain/domainBase.model';
export interface RiSampLevelHist extends DomainBase {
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
    businessUnit?: string;
    discontinue?: string;
    changeEvent?: string;
    riMasterPk?: number;
}