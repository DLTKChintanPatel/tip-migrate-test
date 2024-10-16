
export interface DefectDTO {
    critCode?: string;
    critSN?: number;
    critType?: string;
    defectCode?: string;
    failQty?: number;
    instructions?: string;
    defectLocation?: string;
    remarks?: string;
    measurementText?: string;
    loginId?: string;
    modLinkFrom?: string;
    modLinkSn?: number;
    serials?: string[];
    componentPart?: string;
    componentSerial?: string;
    refDesignator?: string;
    attachmentGrp?: number;
}