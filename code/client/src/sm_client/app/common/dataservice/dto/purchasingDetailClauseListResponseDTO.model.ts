import { BaseInterface } from '../domain/baseInterface.model';
import { BaseDTO } from '../dto/baseDTO.model';
export interface PurchasingDetailClauseListResponseDTO extends BaseDTO, BaseInterface{
    clauseCode?: string;
    clauseDesc?: string;
    clauseMtsn?: number;
    attachmentGrp?: number;
    businessUnit?: string;
    gClauseCodePk?: number;
}