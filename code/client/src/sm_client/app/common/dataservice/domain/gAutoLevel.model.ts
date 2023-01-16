import { DomainBase } from '../domain/domainBase.model';
import { GAutoLevelExt } from '../domain/gAutoLevelExt.model';
export interface GAutoLevel extends DomainBase {
    gautoLevelPk?: number;
    autoLevel?: string;
    autoLevelDesc?: string;
    autoLevelOrder?: number;
    planCode?: string;
    inspectionLevel?: string;
    aql?: number;
    percentQty?: number;
    businessUnit?: string;
    tipDefault?: string;
    sampleType?: string;
    gAutoLevelExt?: GAutoLevelExt;
}