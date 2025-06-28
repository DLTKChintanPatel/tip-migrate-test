import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ApqSubscriptionListRequestDTO extends BaseRequestDTO {
    apqsn?: number;
}