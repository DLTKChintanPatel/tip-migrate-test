
export interface ValidateSerialNumbersRequestDTO {
    serialNumbers?: string[];
    preexistSerialNumbers?: string[];
    quantity?: number;
    serialPattern?: string;
    businessUnit?: string;
    moduleType?: string;
    checkDupPnSn?: string;
    snUniqueOrSnPn?: string;
    partNumber?: string;
}