import { BaseDTO } from './baseDTO.model';
import { GApprReject } from '../domain/gApprReject.model';

export interface ApprRejectUpdateResponseDTO extends BaseDTO {
    apprReject?: GApprReject;
}