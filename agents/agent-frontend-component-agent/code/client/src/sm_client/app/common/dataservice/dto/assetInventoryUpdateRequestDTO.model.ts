import { BaseDTO } from './baseDTO.model';
import { GtMaster } from '../domain/gtMaster.model';
import { AssetInventoryDTO } from './assetInventoryDTO.model';

export interface AssetInventoryUpdateRequestDTO extends BaseDTO {
    inventoryList?: AssetInventoryDTO[];
    invDate?: string;
    invRefDoc?: string;
    invRefDocDate?: string;
    toolOptions?: string;
    businessUnit?: string;
}