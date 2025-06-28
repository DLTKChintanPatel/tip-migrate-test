import { BaseDTO } from '../dto/baseDTO.model';
import { RskAppr } from '../domain/rskAppr.model';
import { RskRecord } from '../domain/rskRecord.model';
export interface RskApprovalsCreateOrUpdateResponseDTO extends BaseDTO {
    rskApprList?: RskAppr[];
    rskRecord?: RskRecord;
}