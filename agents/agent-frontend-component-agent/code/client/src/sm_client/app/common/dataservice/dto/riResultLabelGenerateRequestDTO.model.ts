
export interface RiResultLabelGenerateRequestDTO {
    riLabelOption?: string;
    receiverNum?: string;
    poNumber?: string;
    lineNumber?: number;
    partNumber?: string;
    partRevision?: string;
    partDesc?: string;
    supplier?: string;
    shelfLifeExpire?: string;
    lotQty?: number;
    acceptedQty?: number;
    qty?: number;
    inspectedBy?: string;
    siteCode?: string;
    dateRec?: string;
    dateCompleted?: string;
    uom?: string;
    job?: string;
    iitype?: string;
    supplierName?: string;
    serialNumber?: string;
}