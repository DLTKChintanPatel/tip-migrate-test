import { BaseDTO } from '../dto/baseDTO.model';
import { RskSubscriptionInfoDTO } from '../dto/rskSubscriptionInfoDTO.model';
export interface RskSubscriptionListResponseDTO extends BaseDTO {
    subscriptions?: RskSubscriptionInfoDTO[];
}