import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface WoSerialNumbersRequestDTO extends BaseRequestDTO {
    workOrder?: string;
}