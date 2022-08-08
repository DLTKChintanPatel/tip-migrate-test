import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ApqActionHistoryListRequestDTO extends BaseRequestDTO {
    apqsn?: number;
}