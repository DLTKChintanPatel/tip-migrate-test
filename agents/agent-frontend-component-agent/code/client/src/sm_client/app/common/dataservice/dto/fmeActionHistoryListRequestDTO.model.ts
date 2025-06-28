import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface FmeActionHistoryListRequestDTO extends BaseRequestDTO {
    fmesn?: number;
}