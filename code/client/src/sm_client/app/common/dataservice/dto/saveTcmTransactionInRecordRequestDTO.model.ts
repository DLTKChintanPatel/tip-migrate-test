import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { IMInventoryTransactionRecordDTO } from '../dto/iMInventoryTransactionRecordDTO.model';
import { MaterialExpirSupOverride } from '../domain/materialExpirSupOverride.model';
import { GetInventoryRecordForTransactionOutResponseDTO } from '../dto/getInventoryRecordForTransactionOutResponseDTO.model';
export interface SaveTcmTransactionInRecordRequestDTO extends BaseRequestDTO {
    inventoryList?: IMInventoryTransactionRecordDTO[];
    transactionSnList?: number[];
    errorValue?: string;
    takeConfirmation?: boolean;
    inventoryStatus?: string;
    allocationStatus?: string;
    workOrder?: string;
    locationCode?: string;
    toolNum?: string;
    containerTransacCB?: string;
    transactionType?: string;
    storageType?: string;
    materialExpirSupOverrides?: MaterialExpirSupOverride[];
    loginId?: string;
    validateAssetNumber?: boolean;
    stockRoomLocation?: string;
    fromAPI?: boolean;
    transactionOutDTO?: GetInventoryRecordForTransactionOutResponseDTO;
    isCreatingInventory?: boolean;
}