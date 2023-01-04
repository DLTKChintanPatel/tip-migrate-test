import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface GTransactLogRequestDTO extends BaseRequestDTO {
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
}