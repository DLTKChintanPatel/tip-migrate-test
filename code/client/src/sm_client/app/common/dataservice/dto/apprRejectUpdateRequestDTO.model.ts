import { BaseRequestDTO } from './baseRequestDTO.model';
import { GApprReject } from '../domain/gApprReject.model';

export interface ApprRejectUpdateRequestDTO extends BaseRequestDTO {
    apprReject?: GApprReject;
    isNew?: boolean;
    isReactiviting?: boolean;
}