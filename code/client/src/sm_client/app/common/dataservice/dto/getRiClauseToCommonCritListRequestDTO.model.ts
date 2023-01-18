import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GetRiClauseToCommonCritListRequestDTO extends BaseRequestDTO {
    clauseCode?: string;
}