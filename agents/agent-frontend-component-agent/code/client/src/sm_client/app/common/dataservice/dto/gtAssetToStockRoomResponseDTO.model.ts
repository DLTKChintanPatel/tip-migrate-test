import { BaseDTO } from '../dto/baseDTO.model';
import { GtAssetToStockRoomDTO } from '../dto/gtAssetToStockRoomDTO.model';
export interface GtAssetToStockRoomResponseDTO extends BaseDTO {
    gtAssetToStockRoomList?: GtAssetToStockRoomDTO[];
}