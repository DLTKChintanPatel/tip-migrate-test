import { BaseDTO } from './baseDTO.model';
import { GtMaster } from '../domain/gtMaster.model';
import { AssetInventoryDTO } from './assetInventoryDTO.model';

export interface AssetInventoryResponseDTO extends BaseDTO {
    inventoryList?: AssetInventoryDTO[];
    gtMasterList?: GtMaster[];
}
