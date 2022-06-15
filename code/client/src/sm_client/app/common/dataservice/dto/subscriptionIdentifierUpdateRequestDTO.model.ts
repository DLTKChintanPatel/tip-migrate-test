import { BaseRequestDTO } from './baseRequestDTO.model';
import { GSubscriptionIdent } from '../domain/gSubscriptionIdent.model';

export interface SubscriptionIdentifierUpdateRequestDTO extends BaseRequestDTO{
    subscriptionIdentifierRecord?: GSubscriptionIdent;
    isNew?: boolean;
    isReactivating?: boolean;
}