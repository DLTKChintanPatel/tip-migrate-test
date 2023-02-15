import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { CmSubscriptionInfoDTO } from '../dto/cmSubscriptionInfoDTO.model';
export interface CmSubscriptionSaveUpdateRequestDTO extends BaseRequestDTO {
    cmSubscriptionRelation?: CmSubscriptionInfoDTO;
    isNew?: boolean;
}