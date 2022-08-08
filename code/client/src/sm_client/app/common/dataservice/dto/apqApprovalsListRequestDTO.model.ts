import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ApqApprovalsListRequestDTO extends BaseRequestDTO {
    apqsn?: number;
}