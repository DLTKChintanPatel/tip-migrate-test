import { BaseDTO } from '../dto/baseDTO.model';
import { CaSubscriptionInfoDTO } from '../dto/caSubscriptionInfoDTO.model';
export interface CaSubscriptionListResponseDTO extends BaseDTO {
    subscriptions?: CaSubscriptionInfoDTO[];
}