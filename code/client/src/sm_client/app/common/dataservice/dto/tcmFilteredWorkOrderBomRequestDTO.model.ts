import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface TcmFilteredWorkOrderBomRequestDTO extends BaseRequestDTO {
    projectId?: number;
    taskId?: number;
    wareHouse?: string;
    planningGroup?: string;
    workOrder?: string;
}