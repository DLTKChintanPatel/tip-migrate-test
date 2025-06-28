import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GetSfePriorityRequestDTO extends BaseRequestDTO {
    workOrder?: string;
}