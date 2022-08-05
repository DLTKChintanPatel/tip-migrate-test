import { BaseDTO } from '../dto/baseDTO.model';
import { ApqAppr } from '../domain/apqAppr.model';
export interface ApqApprovalsListResponseDTO extends BaseDTO {
    apqApprList?: ApqAppr[];
}