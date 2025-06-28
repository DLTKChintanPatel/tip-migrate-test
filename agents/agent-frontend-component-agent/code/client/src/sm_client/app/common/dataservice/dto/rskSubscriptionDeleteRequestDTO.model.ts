import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface RskSubscriptionDeleteRequestDTO extends BaseRequestDTO {
    rsksn?: number;
    loginId?: string;
}