
export interface SiCreateRequestDTO {
    siteCode?: string;
    whoModified?: string;
    inspOrigin?: string;
    businessUnit?: string;
    supplier?: string;
    poNumber?: string;
    lineNumber?: number;
    partNumber?: string;
    dueDate?: string;
    partRevision?: string;
    lotQty?: number;
    isSerialized?: string;
    whoResp?: string;
    manufacturer?: string;
    releaseNum?: number;
    overrideWarn?: boolean;
    isLotControlled?: string;
}