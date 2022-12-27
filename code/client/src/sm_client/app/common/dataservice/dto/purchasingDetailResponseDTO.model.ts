import { BaseDTO } from '../dto/baseDTO.model';
import { PurchasingDetailReceipt } from '../domain/purchasingDetailReceipt.model';
import { PurchasingDetailClause } from '../domain/purchasingDetailClause.model';
import { PurchasingDetailShipment } from '../domain/purchasingDetailShipment.model';
export interface PurchasingDetailResponseDTO extends BaseDTO {
    receipts?: PurchasingDetailReceipt[];
    clauses?: PurchasingDetailClause[];
    shipments?: PurchasingDetailShipment[];
}