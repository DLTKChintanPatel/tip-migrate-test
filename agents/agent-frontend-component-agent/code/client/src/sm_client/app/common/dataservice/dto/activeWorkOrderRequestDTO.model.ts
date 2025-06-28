import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ActiveWorkOrderRequestDTO extends BaseRequestDTO {
    workOrder?: string;
}