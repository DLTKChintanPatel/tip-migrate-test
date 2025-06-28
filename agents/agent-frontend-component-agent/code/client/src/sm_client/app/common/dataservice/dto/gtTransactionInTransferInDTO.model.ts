
export interface GtTransactionInTransferInDTO {
    location?: string;
    toolNum?: string;
    inToolType?: string;
    gtMasterPk?: number;
    gtTransUsePk?: number;
    frequency?: number;
    frequencyType?: string;
    gtype?: string;
    stockRoom?: string;
    calDueDate?: Date;
    inQty?: number;
    commentInText?: string;
    inDate?: Date;
}