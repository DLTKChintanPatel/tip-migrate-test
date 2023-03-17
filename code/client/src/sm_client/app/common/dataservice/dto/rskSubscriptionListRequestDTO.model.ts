import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface RskSubscriptionListRequestDTO extends BaseRequestDTO {
    rsksn?: number;
}