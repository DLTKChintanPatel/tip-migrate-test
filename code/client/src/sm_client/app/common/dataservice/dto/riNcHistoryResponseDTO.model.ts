import { BaseDTO } from '../dto/baseDTO.model';
import { RiRecord } from '../domain/riRecord.model';
import { Nonconform } from '../domain/nonconform.model';
export interface RiNcHistoryResponseDTO extends BaseDTO {
    riRecords?: RiRecord[];
    nonconform?: Nonconform[];
}