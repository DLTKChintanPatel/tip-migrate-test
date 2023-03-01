import { BaseDTO } from '../dto/baseDTO.model';
export interface PurchasingDetailClauseCreateResponseDTO extends BaseDTO {
    businessUnit?: string;
    clauseCode?: string;
    origBusinessUnit?: string;
    clauseDesc?: string;
    clauseMtsn?: number;
    attachmentGrp?: number;
    riPoLineItemClausePk?: number;
    shipmentNumber?: number;
}