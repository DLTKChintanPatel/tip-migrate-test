import { BaseDTO } from '../dto/baseDTO.model';
export interface TcLatestInventoryShelfLifeDataResponseDTO extends BaseDTO {
    manufactureDate?: string;
    shelfLifeExpirationDate?: string;
    remainingRoomMinutes?: number;
    latestFound?: boolean;
    toolNum?: string;
    stockRoomLocation?: string;
}