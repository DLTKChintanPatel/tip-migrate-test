import { BaseRequestDTO } from './baseRequestDTO.model';
import { GApprReject}  from '../domain/gApprReject.model'

export interface ApprRejectListRequestDTO extends BaseRequestDTO {
    apprRejectQuery?: GApprReject;
}