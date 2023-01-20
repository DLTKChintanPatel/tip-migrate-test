import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface StockRoomValidationRequestDTO extends BaseRequestDTO {
    toolNum?: string;
    stockRoomLocation?: string;
}