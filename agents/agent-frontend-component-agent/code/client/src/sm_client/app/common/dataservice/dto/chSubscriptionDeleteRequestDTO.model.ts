import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ChSubscriptionDeleteRequestDTO extends BaseRequestDTO {
    chsn?: number;
    loginId?: string;
}