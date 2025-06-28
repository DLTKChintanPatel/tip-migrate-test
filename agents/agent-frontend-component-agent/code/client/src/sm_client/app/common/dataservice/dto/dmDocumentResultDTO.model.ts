import {CustomDataDTO} from './customDataDTO.model';

export interface DmDocumentResultDTO {
    dmDocumentPk?: number;
    dmsn?: number;
    revision?: number;
    docRev?: string;
    dmStatus?: string;
    whoResp?: string;
    docAuthor?: string;
    owner?: string;
    docTitle?: string;
    dmCategory?: string;
    deptNumber?: string;
    dmTypeCode?: string;
    dateCheckedout?: string;
    checkedoutBy?: string;
    evalMtsn?: number;
    attachGrpEval?: number;
    relMtsn?: number;
    attachGrpRel?: number;
    whoModified?: string;
    dateModified?: string;
    revSupersedesPreRev?: string;
    dateVerified?: string;
    verifiedBy?: string;
    docReviewDate?: string;
    isVerified?: string;
    businessUnit?: string;
    filename?: string;
    approvalMtsn?: number;
    attachGrpAppr?: number;
    nextEscDate?: string;
    lastEscLoginid?: string;
    docPath?: string;
    dmrsn?: number;
    docSuperseded?: string;
    dateReleased?: string;
    factoryCode?: string;
    location?: string;
    dmReferenceDoc?: string;
    documentRevision?: string;
    documentIdentifier?: string;
    isApprovalTextRevised?: string;
    isApprovalAttachmentRevised?: string;
    parentDocument?: string;
    docLinkSn?: number;
    docLinkFrom?: string;
    docLinkActive?: string;
    ncsn?: number;
    poNumber?: string;
    poLine?: number;
    dateCreate?: string;
    contract?: string;
    project?: string;
    priorityRating?: string;
    allowViewFromPortal?: string;
    isFillInTemplate?: string;
    productGroup?: string;
    productSubgroup?: string;
    fracasIdentifier?: string;
    programCode?: string;
    escsn?: number;
    whoModifiedSecondary?: string;
    dateModifiedSecondary?: string;
    dateCreateSecondary?: string;
    filenameSecondary?: string;
    dateFileModifiedPrimary?: string;
    dateFileModifiedSecondary?: string;
    statusSecondary?: string;
    alwReleaseSecdOnly?: string;
    docPathSecondary?: string;
    dmrsnSecondary?: number;
    alwEditPeriodicReviewC?: string;
    dateCheckedin?: string;
    checkedinBy?: string;
    statusChkoutinundo?: string;
    releaseNum?: number;
    detailTaskPlanReq?: string;
    taskPlanReadyToExecute?: string;
    // from DM_CHILD_DOCS table entries, if any
    ownedByParent?: string;
    parentDmsn?: number;
    parentDocRev?: string;
    // from DM_RELEASED
    documentStoredAs?: string;
    // latest DM Document status
    latestDmStatus?: string;

    checkedoutDocPath?: string;
    
    message?: string;
    success?: boolean;
    viewOnly?: boolean;
    alwViewExpReviewDateDoc?: string;
    alwViewSupersededDoc?: string;
    alwViewObsDoc?: string;
    typeRestricted?: string;
    docRevIndex?: string;
    associatedSupplier?: string;
    cmRecordPk?: number;
    
    additionalFields?: CustomDataDTO[];

    //item master related data
    partNumber?: string;
    countryCode?: string;
    proprietary?: string;
}