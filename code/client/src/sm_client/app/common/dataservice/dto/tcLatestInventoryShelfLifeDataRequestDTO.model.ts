import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface TcLatestInventoryShelfLifeDataRequestDTO extends BaseRequestDTO {
    tcmInventoryPk?: number;
    workOrderList?: string[];
}