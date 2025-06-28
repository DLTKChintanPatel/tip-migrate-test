import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ApqReverseRequestDTO extends BaseRequestDTO {
    apqsn?: number;
    comments?: string;
    reverseToStatus?: string;
    conditions?: string;
}