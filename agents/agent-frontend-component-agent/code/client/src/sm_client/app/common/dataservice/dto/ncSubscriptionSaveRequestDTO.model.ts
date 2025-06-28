import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { NcSubscriptionRelation } from '../domain/ncSubscriptionRelation.model';
export interface NcSubscriptionSaveRequestDTO extends BaseRequestDTO {
    relation?: NcSubscriptionRelation;
}