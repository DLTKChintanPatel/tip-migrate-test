import { BaseDTO } from './baseDTO.model';
import { GSubscriptionIdent } from '../domain/gSubscriptionIdent.model';

export interface SubscriptionIdentifierListResponseDTO extends BaseDTO{
    subscriptionIdentifierList?: (GSubscriptionIdent) [];
}