import { BaseDTO } from '../dto/baseDTO.model';
import { RiRecord } from '../domain/riRecord.model';
export interface RiMassReassignResponseDTO extends BaseDTO {
    riRecordList?: RiRecord[];
}