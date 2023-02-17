import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CriteriaUsageListRequestDTO extends BaseRequestDTO {
    critSn?: number;
    critCode?: string;
}