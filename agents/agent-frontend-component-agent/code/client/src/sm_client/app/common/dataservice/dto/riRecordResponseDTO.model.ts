import { BaseDTO } from '../dto/baseDTO.model';
import { RiRecord } from '../domain/riRecord.model';
export interface RiRecordResponseDTO extends BaseDTO {
    riRecord?: RiRecord;
}