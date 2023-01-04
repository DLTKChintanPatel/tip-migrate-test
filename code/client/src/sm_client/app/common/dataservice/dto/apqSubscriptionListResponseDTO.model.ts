import { BaseDTO } from '../dto/baseDTO.model';
import { ApqSubscriptionInfoDTO } from '../dto/apqSubscriptionInfoDTO.model';
export interface ApqSubscriptionListResponseDTO extends BaseDTO {
    subscriptions?: ApqSubscriptionInfoDTO[];
}