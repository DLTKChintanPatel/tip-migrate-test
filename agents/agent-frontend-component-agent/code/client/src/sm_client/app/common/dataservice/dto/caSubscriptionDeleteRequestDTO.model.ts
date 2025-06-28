import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CaSubscriptionDeleteRequestDTO extends BaseRequestDTO {
    casn?: number;
    loginId?: string;
}