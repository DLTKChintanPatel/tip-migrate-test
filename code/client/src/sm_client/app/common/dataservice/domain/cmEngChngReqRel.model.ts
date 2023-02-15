import { DomainBase } from '../domain/domainBase.model';
export interface CmEngChngReqRel extends DomainBase {
    cmEngChngReqRelPk?: number;
    cmsn?: number;
    oldRev?: string;
    newRev?: string;
    partNumber?: string;
    dmNum?: number;
    docRev?: string;
    dmCategoryCode?: string;
    ncNum?: string;
    chNum?: string;
    caNum?: string;
    cmNum?: string;
    changeClassification?: string;
    changeDisposition?: string;
    changeEffectivity?: string;
    category?: string;
    businessUnit?: string;
    whoModified?: string;
    dateModified?: string;
    revision?: number;
    dmStatus?: string;
}