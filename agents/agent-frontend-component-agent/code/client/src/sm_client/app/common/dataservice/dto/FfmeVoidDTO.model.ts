import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface FmeVoidDTO extends BaseRequestDTO {
    
    fmesn?: number;
    fmenumber?: string;
    fmeType?: string;
    fmeStatus?: string;
    fmePn?: string;
    fmePo?: string;
    fmeSummary?: string;
    fmeWhoResp?: string;
    whoModified?: string;
    businessUnit?: string;
    dateModified?: Date;
}