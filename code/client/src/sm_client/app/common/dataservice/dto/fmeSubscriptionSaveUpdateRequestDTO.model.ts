import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { FmeSubscriptionInfoDTO } from '../dto/fmeSubscriptionInfoDTO.model';
export interface FmeSubscriptionSaveUpdateRequestDTO extends BaseRequestDTO {
    fmeSubscriptionRelation?: FmeSubscriptionInfoDTO;
    isNew?: boolean;
}