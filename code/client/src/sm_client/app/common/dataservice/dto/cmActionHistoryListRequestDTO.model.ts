import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CmActionHistoryListRequestDTO extends BaseRequestDTO {
    cmsn?: number;
}