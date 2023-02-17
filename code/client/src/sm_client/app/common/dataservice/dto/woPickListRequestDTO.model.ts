import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface WoPickListRequestDTO extends BaseRequestDTO {
    workOrder?: string;
}