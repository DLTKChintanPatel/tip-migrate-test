import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface NcSubscriptionUpdateRequestDTO extends BaseRequestDTO {
    ncSubscriptionRelationPk?: number;
    loginId?: string;
    subscriptionIdent?: string;
}