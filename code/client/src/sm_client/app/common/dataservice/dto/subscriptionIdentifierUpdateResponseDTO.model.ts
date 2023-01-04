import { BaseDTO } from './baseDTO.model';
import { GSubscriptionIdent } from '../domain/gSubscriptionIdent.model';

export interface SubscriptionIdentifierUpdateResponseDTO extends BaseDTO{
    subscriptionIdentifierRecord?: GSubscriptionIdent;
}