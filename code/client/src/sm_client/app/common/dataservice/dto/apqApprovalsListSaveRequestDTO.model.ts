import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { ApqAppr } from '../domain/apqAppr.model';
export interface ApqApprovalsListSaveRequestDTO extends BaseRequestDTO {
    apqsn?: number;
    apqApprList?: ApqAppr[];
}