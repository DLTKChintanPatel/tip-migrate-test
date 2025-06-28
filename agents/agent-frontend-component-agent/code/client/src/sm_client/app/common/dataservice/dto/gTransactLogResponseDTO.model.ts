import { BaseDTO } from "./baseDTO.model";

export interface GTransactLogResponseDTO extends BaseDTO {
    transactId?: number;
    transactDate?: string;
    fromDate?: string;
    toDate?: string;
    loginId?: string;
    businessUnit?: string;
    request?: string;
    response?: string;
    operation?: string;
    userType?: string;
    sourceKey?: string;
    vNumber?: string;
    siteCode?: string;
    moduleType?: string;
    sequenceNumber?: number;
    revision?: string;
    eventType?: string;
    form?: string;
    filename?: string;
    yearMonth?: string;
    atSn?: number;
    exportLicense?: string;
    exportDateValid?: string;
    exportClassificationUs?: string;
    exportClassificationUk?: string;
    connectionIp?: string;
    proprietary?: string;
    attachmentGrp?: number;
    poNumber?: string;
    poLine?: number;
}