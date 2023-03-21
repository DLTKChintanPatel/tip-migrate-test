import { BaseDTO } from '../dto/baseDTO.model';
export interface TcShelfLifeUpdateDataResponseDTO extends BaseDTO {
    partNumber?: string;
    inventoryItemNumber?: string;
    shelfLife?: number;
    roomLifeMinutes?: number;
    remainingRoomMinutes?: number;
    tcmInventoryPk?: number;
    toolNum?: string;
}