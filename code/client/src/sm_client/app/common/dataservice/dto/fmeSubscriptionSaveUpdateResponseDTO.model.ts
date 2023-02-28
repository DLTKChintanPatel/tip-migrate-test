import { BaseDTO } from '../dto/baseDTO.model';
import { FmeSubscriptionInfoDTO } from '../dto/fmeSubscriptionInfoDTO.model';
export interface FmeSubscriptionSaveUpdateResponseDTO extends BaseDTO {
    fmeSubscriptionRelation?: FmeSubscriptionInfoDTO;
}