import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { TcmInventoryWorkOrderDataDTO } from '../dto/tcmInventoryWorkOrderDataDTO.model';
export interface TcmInventoryListMassCompeletionRequestDTO extends BaseRequestDTO {
    inventoryWorkOrderDataDTOList?: TcmInventoryWorkOrderDataDTO[];
}