import { BaseDTO } from '../dto/baseDTO.model';
import { NcSubscriptionInfoDTO } from '../dto/ncSubscriptionInfoDTO.model';
export interface NcSubscriptionListResponseDTO extends BaseDTO {
    subscriptions?: NcSubscriptionInfoDTO[];
}