import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GtAssetToStockRoomDTO } from '../dto/gtAssetToStockRoomDTO.model';
export interface GtAssetToStockRoomSaveUpdateDeleteRequestDTO extends BaseRequestDTO {
    deleting?: boolean;
    creating?: boolean;
    updating?: boolean;
    toolNum?: string;
    businessUnit?: string;
    stockRoom?: string;
    gtype?: string;
    assetToStockRoomLocationList?: GtAssetToStockRoomDTO[];
}