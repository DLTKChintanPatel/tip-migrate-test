import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { TcmInventory } from '../domain/tcmInventory.model';
import { CopyInventoryRecordDTO } from '../dto/copyInventoryRecordDTO.model';
export interface TCMInventorySaveOrUpdateRequestDTO extends BaseRequestDTO {
    inventory?: TcmInventory;
    commentUpdated?: boolean;
    commentText?: string;
    isNew?: boolean;
    validationSuppress?: boolean;
    acceptedWarn?: boolean;
    numberOfCopies?: number;
    manufactureDateValidationIgnored?: boolean;
    fromAPI?: boolean;
    copyInventoryRecordList?: CopyInventoryRecordDTO[];
    updateQtySn?: boolean;
    reasonCode?: string;
    reasonForAdjustmentText?: string;
}