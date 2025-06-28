import { BaseDTO } from '../dto/baseDTO.model';
import { RiClauseToCommonCrit } from '../dto/riClauseToCommonCrit.model';
export interface GetRiClauseToCommonCritListResponseDTO extends BaseDTO {
    clauseToCommonCritList?: RiClauseToCommonCrit[];
}