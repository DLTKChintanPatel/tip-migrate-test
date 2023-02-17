import { BaseDTO } from '../dto/baseDTO.model';
export interface SingleCommonCriteriaLookupRequestDTO extends BaseDTO {
    businessUnit?: string;
    critCode?: string;
    lotQty?: number;
    critRev?: number;
}