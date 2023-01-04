import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ApqSubscriptionDeleteRequestDTO extends BaseRequestDTO {
    apqsn?: number;
    loginId?: string;
}