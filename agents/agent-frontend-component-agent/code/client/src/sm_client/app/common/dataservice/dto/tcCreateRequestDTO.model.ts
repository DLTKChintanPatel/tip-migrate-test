
export interface TcCreateRequestDTO {
    workOrder?: string;
    partNumber?: string;
    partRevision?: string;
    serialNumber?: string;
    serialNumberList?: string[];
    quantity?: number;
    lotCode?: string;
    dateCode?: string;
    heatCode?: string;
    traceCode?: string;
    useTraceBom?: string;
    usePickList?: string;
    operationCode?: string;
    ulComments?: string;
    loginId?: string;
    businessUnit?: string;
    skipOperationCodeValidation?: boolean;
    skipBomUpperLevelValidation?: boolean;
    skipSerialPartValidation?: boolean;
    serialListToSkipValidation?: string[];
    onlyCreateSNUpper?: boolean;
    receiverNum?: string;
    isLotCode?: boolean;
    inventoryItemNumber?: string;
    ipsn?: number;
}