import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface TraceableIndenturedListsRequestDTO extends BaseRequestDTO {
    ulsn?: number;
    llPartNumber?: string;
    llSerialNumber?: string;
    lotCode?: string;
    heatCode?: string;
    dateCode?: string;
    workOrder?: string;
    receiverNumber?: string;
}