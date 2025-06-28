import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GtProcCalibPmResultsRequestDTO extends BaseRequestDTO {
    gtsn?: number;
    toolNum?: string;
}