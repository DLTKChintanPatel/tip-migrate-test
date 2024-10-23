import { DomainBase } from '../domain/domainBase.model';
export interface DmWhereUsed extends DomainBase {
    dmWhereUsedPk?: number;
    dmsn?: number;
    attachmentGrp?: number;
    atSn?: number;
    moduleType?: string;
    dateRevised?: string;
    revisedBy?: string;
    planNumber?: string;
    planRevision?: string;
    operationCode?: string;
    linked?: string;
    businessUnit?: string;
    partAssetNum?: string;
    critTaskSerial?: string;
    paramTypeCode?: string;
    attachBarName?: string;
    seqSuppNum?: string;
    whereUsedModule?: string;
}