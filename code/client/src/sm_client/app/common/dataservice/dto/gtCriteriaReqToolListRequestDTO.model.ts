import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GtCriteriaReqToolListRequestDTO extends BaseRequestDTO {
    critSn?: number;
    critRev?: number;
    critCode?: string;
}