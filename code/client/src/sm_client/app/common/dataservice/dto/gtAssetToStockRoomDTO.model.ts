import { GtLocation } from '../domain/gtLocation.model';
export interface GtAssetToStockRoomDTO extends GtLocation {
    gtAssetToStockRoomRelPk?: number;
    toolNum?: string;
}