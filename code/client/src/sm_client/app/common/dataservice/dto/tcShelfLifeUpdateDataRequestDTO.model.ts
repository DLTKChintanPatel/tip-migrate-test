import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface TcShelfLifeUpdateDataRequestDTO extends BaseRequestDTO {
    partNumber?: string;
    workOrder?: string;
    inventoryItemNumber?: string;
}