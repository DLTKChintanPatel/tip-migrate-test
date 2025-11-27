
export interface TraceableElementDTO {
    businessUnit?: string;
    transactSn?: number;
    serialNumber?: string;
    dateCode?: string;
    heatCode?: string;
    lotCode?: string;
    traceCode?: string;
    quantity?: number;
    modLinkTransactSn?: number;
    modLinkFrom?: string;
    receiverNum?: string;
    isSerialNumberTraceable?: boolean;
}