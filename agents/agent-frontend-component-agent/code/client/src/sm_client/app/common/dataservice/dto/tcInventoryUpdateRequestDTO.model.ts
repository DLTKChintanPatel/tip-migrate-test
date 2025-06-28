import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface TcInventoryUpdateRequestDTO extends BaseRequestDTO {
    tcmInventoryPkList?: number[];
    manufactureDate?: string;
    shelfLifeExpirationDate?: string;
    remainingRoomMinutes?: number;
    toolNum?: string;
    stockRoomLocation?: string;
}