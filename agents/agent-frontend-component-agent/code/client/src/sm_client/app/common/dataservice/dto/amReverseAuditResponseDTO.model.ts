import { BaseDTO } from '../dto/baseDTO.model';
import { AmRecord } from '../domain/amRecord.model';
export interface AmReverseAuditResponseDTO extends BaseDTO {
    amRecord?: AmRecord;
}