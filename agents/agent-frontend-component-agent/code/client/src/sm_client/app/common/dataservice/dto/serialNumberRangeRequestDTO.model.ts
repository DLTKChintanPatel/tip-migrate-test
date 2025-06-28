
export interface SerialNumberRangeRequestDTO {
    startingSerial?: string;
    endingSerial?: string;
    serialPattern?: string;
    quantity?: number;
    businessUnit?: string;
    moduleType?: string;
    checkDupPnSn?: string;
    snUniqueOrSnPn?: string;
    partNumber?: string;
    removeStarting?: boolean;
    specialCharacters?: string;
    activateSnSpecialChars?: boolean;
}