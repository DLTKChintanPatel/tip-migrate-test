import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface UpdateOrSaveSfePriorityRequestDTO extends BaseRequestDTO {
    workOrder?: string;
    priority?: string;
}