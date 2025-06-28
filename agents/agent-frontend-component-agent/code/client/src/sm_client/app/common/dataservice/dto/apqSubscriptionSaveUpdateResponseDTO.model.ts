import { BaseDTO } from '../dto/baseDTO.model';
import { ApqSubscriptionInfoDTO } from '../dto/apqSubscriptionInfoDTO.model';
export interface ApqSubscriptionSaveUpdateResponseDTO extends BaseDTO {
    apqSubscriptionRelation?: ApqSubscriptionInfoDTO;
}