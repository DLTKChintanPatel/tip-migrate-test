import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CaSubscriptionUpdateRequestDTO extends BaseRequestDTO {
    caSubscriptionRelationPk?: number;
    loginId?: string;
    subscriptionIdent?: string;
}