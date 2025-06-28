import { BaseDTO } from '../dto/baseDTO.model';
import { RiRecord } from '../domain/riRecord.model';
export interface SelectSiRecordResponseDTO extends BaseDTO {
    siRecordList?: RiRecord[];
}