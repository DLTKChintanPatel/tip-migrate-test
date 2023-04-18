import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { IMInventoryTransactionRecordDTO } from '../dto/iMInventoryTransactionRecordDTO.model';
import { MaterialExpirSupOverride } from '../domain/materialExpirSupOverride.model';
export interface GetInventoryRecordForTransactionOutResponseDTO extends BaseRequestDTO {
    inventoryList?: IMInventoryTransactionRecordDTO[];
    transactionSnList?: number[];
    transactionPkList?: number[];
    errorValue?: string;
    takeConfirmation?: boolean;
    inventoryStatus?: string;
    allocationStatus?: string;
    workOrder?: string;
    locationCode?: string;
    toolNum?: string;
    containerTransacCB?: string;
    materialExpirSupOverrides?: MaterialExpirSupOverride[];
    remainingCoolerMinutes?: number;
    coolerLifeWarningMinutes?: number;
    remainingRoomMinutes?: number;
    roomLifeWarningMinutes?: number;
    loginId?: string;
    inventoryRecord?: IMInventoryTransactionRecordDTO;
    dependsOnNextWarning?: boolean;
    transactionType?: string;
}