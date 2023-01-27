import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface WorkOrderRepairNumListRequestDTO extends BaseRequestDTO {
    repairNumber?: string;
}