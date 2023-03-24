import { BaseDTO } from '../dto/baseDTO.model';
import { AssociatedInventoryRecordDTO } from '../dto/associatedInventoryRecordDTO.model';
export interface AssociatedInventoryResponseDTO extends BaseDTO {
    inventoryList?: AssociatedInventoryRecordDTO[];
}