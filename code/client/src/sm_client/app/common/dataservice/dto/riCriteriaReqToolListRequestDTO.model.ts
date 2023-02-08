import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface RiCriteriaReqToolListRequestDTO extends BaseRequestDTO {
    critSn?: number;
    critCode?: string;
    critRev?: number;
}