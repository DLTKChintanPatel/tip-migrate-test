import { BaseDTO } from '../dto/baseDTO.model';
import { ChSubscriptionInfoDTO } from '../dto/chSubscriptionInfoDTO.model';
export interface ChSubscriptionListResponseDTO extends BaseDTO {
    subscriptions?: ChSubscriptionInfoDTO[];
}