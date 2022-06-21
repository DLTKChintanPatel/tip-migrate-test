import { BaseDTO } from "./baseDTO.model";
import { GtStockRoomResponseDTO } from "./gtStockRoomResponseDTO.model";


export interface GtStockRoomResponseListDTO extends BaseDTO {
    gtStockRoomList?: GtStockRoomResponseDTO[];
}