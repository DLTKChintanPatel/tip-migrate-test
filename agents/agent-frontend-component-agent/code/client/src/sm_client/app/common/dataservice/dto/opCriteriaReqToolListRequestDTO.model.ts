import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface OpCriteriaReqToolListRequestDTO extends BaseRequestDTO {
    operationCode?: string;
    revision?: number;
}