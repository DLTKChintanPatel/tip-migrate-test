import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface WoBOMRequestDTO extends BaseRequestDTO {
    workOrder?: string;
    partNumber?: string;
}