import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ActionItemHistoryRequestDTO extends BaseRequestDTO {
    actionItemNumber?: number;
}