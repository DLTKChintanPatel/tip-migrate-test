import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface TCMInventoryDeleteOrReactivateRequestDTO extends BaseRequestDTO {
    tcmInventoryPk?: number;
    risn?: number;
    inventoryItemNumber?: string;
    skipReceiverValidation?: boolean;
}