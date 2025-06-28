
export interface TcGetLowerRequestDTO {
    ulsn?: number;
    ulRev?: number;
    serialNumber?: string;
    partNumber?: string;
    traceBySerialNumber?: string;
    businessUnit?: string;
    workOrder?: string;
    inventoryItemNumber?: string;
    lotCode?: string;
    heatCode?: string;
    dateCode?: string;
    traceCode?: string;
    receiverNumber?: string;
    rStatus?: string;
    ipsn?: number;
}