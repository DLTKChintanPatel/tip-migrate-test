import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ProcessListRequestDTO extends BaseRequestDTO {
    processCode?: string;
    processDesc?: string;
}