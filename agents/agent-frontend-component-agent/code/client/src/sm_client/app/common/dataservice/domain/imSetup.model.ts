import { DomainBase } from './domainBase.model';
export interface ImSetup extends DomainBase {
    allowShelfLifeExpirationEntry?: string;
    businessUnit?: string;
    commentsAttachmentGrp?: number;
    commentsMtsn?: number;
    locateCodeValidate?: string;
    reqToolNum?: string;
    revision?: number;
    revisedBy?: string;
    revisionDate?: string;
    toolNumValidate?: string;
    matlOverConsNotifTemplate?: string;
    imSetupPk?: number;
    autoGenLabel?: string;
    matlAllocProjectValidate?: string;
    gtype?: string;
    stockRoom?: string;
    stockRoomLocation?: string;
    stockRoomLocationValidate?: string;
    defaultTotalQtyToAllocate?: string;
}