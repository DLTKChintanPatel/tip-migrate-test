import { BaseDTO } from '../dto/baseDTO.model';
export interface NonconformanceListRequestDTO extends BaseDTO {
    atRework?: string;
    businessUnit?: string;
    masterBusinessUnit?: string;
    orderNum?: string;
    operation?: string;
    stepOrder?: string;
    subStepOrder?: string;
    partNum?: string;
    ipsn?: number;
    serialsList?: string[];
    serialNumber?: string;
    showLimitedRecord?: boolean;
    ncStatus?: string;
}