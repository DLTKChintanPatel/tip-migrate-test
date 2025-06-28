import { BaseDTO } from '../dto/baseDTO.model';
import { RiClauseDTO } from '../dto/riClauseDTO.model';
import { RiPoLineItem } from '../domain/riPoLineItem.model';
export interface RIPurchaseDetailResponseDTO extends BaseDTO {
    clauseList?: RiClauseDTO[];
    riPoLineItem?: RiPoLineItem;
}