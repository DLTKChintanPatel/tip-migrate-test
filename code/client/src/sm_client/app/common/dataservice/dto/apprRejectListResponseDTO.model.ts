import {BaseDTO} from './baseDTO.model';
import { GApprReject } from '../domain/gApprReject.model';

export interface ApprRejectListResponseDTO extends BaseDTO {
    apprRejectList?: GApprReject[];
}