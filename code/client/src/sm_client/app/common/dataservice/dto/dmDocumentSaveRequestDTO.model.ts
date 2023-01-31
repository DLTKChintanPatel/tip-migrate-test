
export interface DmDocumentSaveRequestDTO {
    dmrsn?: number;
    dmsn?: number;
    filename?: string;
    dateModified?: string;
    document?: number[];
    businessUnit?: string;
    supplier?: string;
    siteCode?: string;
    docRev?: string;
    dmStatus?: string;
    docAuthor?: string;
    owner?: string;
    dmCategory?: string;
    deptNumber?: string;
    dmTypeCode?: string;
    poNumber?: string;
    poLine?: number;
    releaseNum?: number;
    receiverNum?: string;
    docTitle?: string;
    documentIdentifier?: string;
    documentRevision?: string;
    dmReferenceDoc?: string;
}