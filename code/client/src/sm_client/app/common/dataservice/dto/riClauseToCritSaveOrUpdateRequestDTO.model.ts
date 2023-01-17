import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { RiClauseToCommonCrit } from '../dto/riClauseToCommonCrit.model';
export interface RiClauseToCritSaveOrUpdateRequestDTO extends BaseRequestDTO {
    clauseToCommonCritList?: RiClauseToCommonCrit[];
    clauseCode?: string;
}