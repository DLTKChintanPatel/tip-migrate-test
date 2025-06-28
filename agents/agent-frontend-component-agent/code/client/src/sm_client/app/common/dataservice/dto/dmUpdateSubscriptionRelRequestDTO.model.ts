import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { DmSubscriptionDTO } from '../dto/dmSubscriptionDTO.model';
export interface DmUpdateSubscriptionRelRequestDTO extends BaseRequestDTO {
    dmsn?: number;
    isDeleting?: boolean;
    dmSubscriptionRel?: DmSubscriptionDTO;
}