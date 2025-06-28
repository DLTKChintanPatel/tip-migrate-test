import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface RskVoidDTO extends BaseRequestDTO {
    rsksn?: number;
    rsknumber?: string;
    rskType?: string;
    rskStatus?: string;
    rskPn?: string;
    rskPo?: string;
    rskSummary?: string;
    rskWhoResp?: string;
    whoModified?: string;
    businessUnit?: string;
    dateModified?: string;
}