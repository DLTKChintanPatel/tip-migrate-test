import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface NcTraceableHistoryRequestDTO extends BaseRequestDTO {
    partNumber?: string;
    sn?: string[];
    lotCode?: string[];
    dateCode?: string[];
    heatCode?: string[];
    traceCode?: string[];
}