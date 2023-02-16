import { BaseDTO } from '../dto/baseDTO.model';
export interface PurchasingDetailClauseListResponseDTO extends BaseDTO {
    clauseCode?: string;
    clauseDesc?: string;
    clauseMtsn?: number;
    attachmentGrp?: number;
    businessUnit?: string;
    gClauseCodePk?: number;
}