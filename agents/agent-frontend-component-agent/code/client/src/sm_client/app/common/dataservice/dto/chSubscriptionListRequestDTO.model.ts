import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ChSubscriptionListRequestDTO extends BaseRequestDTO {
    chsn?: number;
    loginId?: string;
}