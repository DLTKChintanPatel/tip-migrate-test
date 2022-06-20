import { BaseDTO } from "./baseDTO.model";
import { GtStockRoomResponseDTO } from "../domain/gtStockRoomResponseDTO.model";


export interface GtStockRoomResponseListDTO extends BaseDTO {
    gtStockRoomList?: GtStockRoomResponseDTO[];
}