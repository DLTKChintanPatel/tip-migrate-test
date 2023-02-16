import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface MassUpdateOrSaveSfePriorityRequsetDTO extends BaseRequestDTO {
    workOrderList?: string[];
    priority?: string;
    isDelete?: boolean;
}