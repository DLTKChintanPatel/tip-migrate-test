import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { ApqSubscriptionInfoDTO } from '../dto/apqSubscriptionInfoDTO.model';
export interface ApqSubscriptionSaveUpdateRequestDTO extends BaseRequestDTO {
    apqSubscriptionRelation?: ApqSubscriptionInfoDTO;
    isNew?: boolean;
}