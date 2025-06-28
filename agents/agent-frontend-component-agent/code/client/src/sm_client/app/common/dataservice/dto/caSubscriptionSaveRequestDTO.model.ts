import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { CaSubscriptionRelation } from '../domain/caSubscriptionRelation.model';
export interface CaSubscriptionSaveRequestDTO extends BaseRequestDTO {
    relation?: CaSubscriptionRelation;
}