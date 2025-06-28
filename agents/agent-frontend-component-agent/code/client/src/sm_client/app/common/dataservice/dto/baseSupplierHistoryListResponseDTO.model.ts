import { BaseDTO } from '../dto/baseDTO.model';
import { SupplierHistoryResponseInt } from '../dto/supplierHistoryResponseInt.model';
export interface BaseSupplierHistoryListResponseDTO extends BaseDTO {
    historyRecordList?: SupplierHistoryResponseInt[];
}