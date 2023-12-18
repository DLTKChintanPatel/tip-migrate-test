import { BaseDTO } from '../dto/baseDTO.model';
export interface NonconformanceGetRequestDTO extends BaseDTO {
    ncsn?: number;
    ncnumber?: string;
    ncType?: string;
    ncTypeRev?: number;
    loginId?: string;
    businessUnit?: string;
    isNcViewOnly?: boolean;
    siteCode?: string;
    supplierNumber?: string;
    securityGroups?: string[];
    shouldFetchWorkCenterDescription?: boolean;
    workOrder?: string;
    operationCode?: string;
    stepOrder?: number;
    stepOrderSub?: number;
}
