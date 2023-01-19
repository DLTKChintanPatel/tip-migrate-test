import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface RiSpecificCriteriaHistoryRequestDTO extends BaseRequestDTO {
    critSn?: number;
    critCode?: string;
}