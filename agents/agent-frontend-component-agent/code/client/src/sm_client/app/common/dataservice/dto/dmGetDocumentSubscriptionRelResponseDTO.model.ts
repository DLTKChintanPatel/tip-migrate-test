import { BaseDTO } from '../dto/baseDTO.model';
import { DmSubscriptionDTO } from '../dto/dmSubscriptionDTO.model';
import { GSubscriptionIdent } from '../domain/gSubscriptionIdent.model';
export interface DmGetDocumentSubscriptionRelResponseDTO extends BaseDTO {
    dmSubscriptionRel?: DmSubscriptionDTO[];
    subscriptionIdent?: GSubscriptionIdent[];
}