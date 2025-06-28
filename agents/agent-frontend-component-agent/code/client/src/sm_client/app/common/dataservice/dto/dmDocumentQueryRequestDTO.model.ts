export interface DMDocumentQueryRequestDTO {
    loginId?: string;
    businessUnit?: string;
    dmsn?: number;
    documentIdentifier?: string;
    docTitle?: string;
    dmReferenceDoc?: string;
    dmTypeCode?: string;
    dmCategory?: string;
    deptNumber?: string;
    assignedTo?: string;
    //customer
    docAuthor?: string;
    owner?: string;
    dateCreateFrom?: string;
    dateCreateTo?: string;
    dateReleasedFrom?: string;
    dateReleasedTo?: string;
    docReviewDateFrom?: string;
    docReviewDateTo?: string;
    factoryCode?: string;
    location?: string;
    programCode?: string;
    keyword?: string;
    contract?: string;
    project?: string;
    priorityRating?: string;
    isDocSuperseded?: string;
    isObsoleteDocument?: string;
    isFillInTemplate?: string;
    partNumber?: string;
    customerNumber?: string;
    supplier?: string;
    siteCode?: string;
    //show where used
    isParentDocument?: string;
    isOwnedByParent?: string;
    isForAttachmentBar?: string;
    authenticated?: boolean;
    businessUnits?: string[];
    supplierSiteCodeMap?: any;
    fromDmViewer?: boolean;
}