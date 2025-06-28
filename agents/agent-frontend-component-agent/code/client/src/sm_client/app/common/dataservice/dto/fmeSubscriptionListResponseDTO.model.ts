import { BaseDTO } from '../dto/baseDTO.model';
import { FmeSubscriptionInfoDTO } from '../dto/fmeSubscriptionInfoDTO.model';
export interface FmeSubscriptionListResponseDTO extends BaseDTO {
    subscriptions?: FmeSubscriptionInfoDTO[];
}