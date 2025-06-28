import { BaseDTO } from '../dto/baseDTO.model';
import { ApqAppr } from '../domain/apqAppr.model';
import { ApqRecord } from '../domain/apqRecord.model';
export interface ApqApprovalsCreateOrUpdateResponseDTO extends BaseDTO {
    apqApprList?: ApqAppr[];
    apqRecord?: ApqRecord;
}