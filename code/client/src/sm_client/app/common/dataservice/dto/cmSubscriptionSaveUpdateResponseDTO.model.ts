import { BaseDTO } from '../dto/baseDTO.model';
import { CmSubscriptionInfoDTO } from '../dto/cmSubscriptionInfoDTO.model';
export interface CmSubscriptionSaveUpdateResponseDTO extends BaseDTO {
    cmSubscriptionRelation?: CmSubscriptionInfoDTO;
}