
export interface SerialNumberSaveDTO {
    serialNum?: string;
    mrpStatus?: string;
    ipTransactSn?: number;
    heatCode?: string;
    lotCode?: string;
    dateCode?: string;
    storedUid?: string;
    rawUid?: string;
    concatenatedUid?: string;
    uidConfirmed?: string;
    whoConfirmed?: string;
    dateConfirmed?: Date;
    quantity?: number;
    ipTransactPk?: number;
}