import { BaseDTO } from '../dto/baseDTO.model';
import { PurchasingDetailListResponseDTO } from '../dto/purchasingDetailListResponseDTO.model';
export interface PurchasingDetailMassUpdateResponseDTO extends BaseDTO {
    preventedRecordsMessage?: string;
    purchasingDetailList?: PurchasingDetailListResponseDTO[];
}