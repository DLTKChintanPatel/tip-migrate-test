import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { ChSubscriptionRelation } from '../domain/chSubscriptionRelation.model';
export interface ChSubscriptionSaveRequestDTO extends BaseRequestDTO {
    relation?: ChSubscriptionRelation;
}