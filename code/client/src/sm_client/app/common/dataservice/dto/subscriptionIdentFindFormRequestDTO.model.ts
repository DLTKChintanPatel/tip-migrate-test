import { BaseRequestDTO } from './baseRequestDTO.model';

export interface SubscriptionIdentFindFormRequestDTO extends BaseRequestDTO {
    subscriptionIdent?: string;
    subscriptionDesc?: string;
    businessUnit?: string;
}