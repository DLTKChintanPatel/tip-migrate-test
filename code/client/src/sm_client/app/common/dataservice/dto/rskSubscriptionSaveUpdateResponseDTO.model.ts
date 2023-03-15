import { BaseDTO } from '../dto/baseDTO.model';
import { RskSubscriptionInfoDTO } from '../dto/rskSubscriptionInfoDTO.model';
export interface RskSubscriptionSaveUpdateResponseDTO extends BaseDTO {
    rskSubscriptionRelation?: RskSubscriptionInfoDTO;
}