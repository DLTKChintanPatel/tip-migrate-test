import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface AutoFillInspectionProcessCodeRequestDTO extends BaseRequestDTO {
    operationCode?: string;
    partNumber?: string;
}