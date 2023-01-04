import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ApqDeleteRequestDTO extends BaseRequestDTO {
    apqsn?: number;
}