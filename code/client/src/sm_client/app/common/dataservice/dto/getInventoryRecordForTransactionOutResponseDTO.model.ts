import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { IMInventoryTransactionRecordDTO } from '../dto/iMInventoryTransactionRecordDTO.model';
export interface GetInventoryRecordForTransactionOutResponseDTO extends BaseRequestDTO {
    inventoryList?: IMInventoryTransactionRecordDTO[];
    transactionSnList?: number[];
    transactionPkList?: number[];
    takeConfirmation?: boolean;
    inventoryStatus?: string;
    allocationStatus?: string;
    workOrder?: string;
    locationCode?: string;
    toolNum?: string;
    containerTransacCB?: string;
    loginId?: string;
    inventoryRecord?: IMInventoryTransactionRecordDTO;
    dependsOnNextWarning?: boolean;
    transactionType?: string;
}