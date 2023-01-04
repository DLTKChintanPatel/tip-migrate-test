import { BaseRequestDTO } from './baseRequestDTO.model';

export interface SubscriptionIdentifierListRequestDTO extends BaseRequestDTO{
    subscriptionIdent?: string;
    subscriptionDesc?: string;
    rStatus?: string;
    businessUnit?: string;
    includeChild?: boolean;
}