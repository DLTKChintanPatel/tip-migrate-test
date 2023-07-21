import { BaseRequestDTO } from './baseRequestDTO.model';


export interface ApqVoidDTO extends BaseRequestDTO {
    apqsn?: number;
    apqnumber?: string;
    apqType?: string;
    apqStatus?: string;
    apqPn?: string;
    apqPo?: string;
    apqSummary?: string;
    apqWhoResp?: string;
    whoModified?: string;
    businessUnit?: string;
    dateModified?: Date;
    typeRev?: number;
}