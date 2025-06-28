
export interface RiTransactDTO {
    riTransactPk?: number;
    receiverNum?: string;
    partNumber?: string;
    beginningSn?: string;
    endingSn?: string;
    action?: string;
    rstatus?: string;
    whoResp?: string;
    qtySn?: number;
    riNcsn?: number;
    dateTransact?: string;
    riTransactSn?: number;
    businessUnit?: string;
    supplierSn?: string;
    usedInReceipt?: string;
    uidConfirmed?: string;
    dateConfirmed?: Date;
    whoConfirmed?: string;
    storedUid?: string;
    dateCode?: string;
    lotCode?: string;
    heatCode?: string;
    traceCode?: string;
    rawUid?: string;
    concatenatedUid?: string;
    hostSerialLotSubKey?: number;
    hostTransQty?: number;
    revision?: number;
    modLinkTransactSn?: number;
    siteCode?: string;
    ardNumber?: string;
    manufacturer?: string;
    systemLot?: string;
    hostOrderNumber?: string;
    shelfLifeExpire?: string;
    inventoryItemNumber?: string;
    manufacturerDesc?: string;
    configCreated?: string;
    ncnumber?: string;
    ncStatus?: string;
    custom1?: string;
    custom2?: string;
    custom3?: string;
    serialNum?: string;
}

export interface ExtendedRiTransctDTO extends RiTransactDTO {
    serialsAdded?: string[],
    qtySn?: number;
}