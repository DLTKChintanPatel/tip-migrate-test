import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface RiCriteriaUsageListRequestDTO extends BaseRequestDTO {
    critCode?: string;
    critSn?: number;
}