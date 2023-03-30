import { BaseDTO } from '../dto/baseDTO.model';
import { RiRecord } from '../domain/riRecord.model';
export interface ReassignSiResponseDTO extends BaseDTO {
    siRecords?: RiRecord;
}