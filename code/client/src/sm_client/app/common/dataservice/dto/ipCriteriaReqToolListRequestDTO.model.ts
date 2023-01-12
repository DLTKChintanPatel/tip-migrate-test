import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface IpCriteriaReqToolListRequestDTO extends BaseRequestDTO {
    critSn?: number;
    critCode?: string;
    critRev?: number;
}