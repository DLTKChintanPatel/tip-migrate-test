import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface NcVoidDataRequestDTO extends BaseRequestDTO {
    ncnumber?: string;
    ncPn?: string;
    ncStatus?: string[];
    ncCommodity?: string;
    ncWhoResp?: string;
    ncRecNum?: string;
    ncPo?: string;
    ncLn?: string;
    ncSupplier?: string;
    ncSupPn?: string;
    ncFailChain?: string;
    ncReferenceDoc?: string;
    workOrder?: string;
}