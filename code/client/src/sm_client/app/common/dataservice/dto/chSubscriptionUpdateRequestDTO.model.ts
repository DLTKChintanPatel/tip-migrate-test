import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ChSubscriptionUpdateRequestDTO extends BaseRequestDTO {
    chSubscriptionRelationPk?: number;
    loginId?: string;
    subscriptionIdent?: string;
    chsn?: number;
}