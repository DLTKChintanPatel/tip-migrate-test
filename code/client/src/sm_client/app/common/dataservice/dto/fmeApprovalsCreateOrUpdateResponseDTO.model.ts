import { BaseDTO } from '../dto/baseDTO.model';
import { FmeAppr } from '../domain/fmeAppr.model';
import { FmeRecord } from '../domain/fmeRecord.model';
export interface FmeApprovalsCreateOrUpdateResponseDTO extends BaseDTO {
    fmeApprList?: FmeAppr[];
    fmeRecord?: FmeRecord;
}