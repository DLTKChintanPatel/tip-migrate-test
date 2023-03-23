import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface RskActionHistoryListRequestDTO extends BaseRequestDTO {
    rsksn?: number;
}