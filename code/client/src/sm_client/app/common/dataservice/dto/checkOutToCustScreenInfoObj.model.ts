
export interface CheckOutToCustScreenInfoObj {
    customer?: string;
    programCode?: string;
    contract?: string;
    packingSlipMsNumDD250?: string;
    packingSlipMsNumDD1149?: string;
    shippingDocuments?: string;
    dateOfShipperDocument?: string;
    shipperAuthDoc?: string;
    dateSent?: string;
    dateOfExpectedReturn?: string;
    shipperAuthDate?: Date;
    commentsText?: string;
    sendNotifToProgram?: boolean;
}