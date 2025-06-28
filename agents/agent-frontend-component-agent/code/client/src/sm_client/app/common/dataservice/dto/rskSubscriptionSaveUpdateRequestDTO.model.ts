import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { RskSubscriptionInfoDTO } from '../dto/rskSubscriptionInfoDTO.model';
export interface RskSubscriptionSaveUpdateRequestDTO extends BaseRequestDTO {
    rskSubscriptionRelation?: RskSubscriptionInfoDTO;
    isNew?: boolean;
}