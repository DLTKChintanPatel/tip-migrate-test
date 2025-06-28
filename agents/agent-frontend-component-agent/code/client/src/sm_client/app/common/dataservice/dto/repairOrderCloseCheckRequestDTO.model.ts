import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface RepairOrderCloseCheckRequestDTO extends BaseRequestDTO {
    repairNumber?: string;
}