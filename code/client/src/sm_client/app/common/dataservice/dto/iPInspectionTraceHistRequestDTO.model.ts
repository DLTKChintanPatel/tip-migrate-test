import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface IPInspectionTraceHistRequestDTO extends BaseRequestDTO {
    serialNumber?: string;
    partNumber?: string;
    workOrder?: string;
}