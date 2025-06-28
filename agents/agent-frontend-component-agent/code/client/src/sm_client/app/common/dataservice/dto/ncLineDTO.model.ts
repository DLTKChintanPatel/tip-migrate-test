
export interface NcLineDTO {
    ncsn?: number;
    ncLetter?: string;
    businessUnit?: string;
    loginid?: string;
    revision?: number;
    defectCode?: string;
    description?: string;
    isTextRevised?: string;
    defectQty?: number;
    lineQty?: number;
    nclineMtsn?: number;
    attachmentGrp?: number;
    dispPn?: string;
    dispPnSn?: string;
    referenceDesignator?: string;
    defectLocation?: string;
    modLinkFrom?: string;
    modLinkSn?: number;
    processCode?: string;
    disposition?: string;
    canumber?: string;
    causeCode?: string;
    complaintCode?: string;
    ncDesc?: string;
    ncInvestigation?: string;
    serials?: string[];
}