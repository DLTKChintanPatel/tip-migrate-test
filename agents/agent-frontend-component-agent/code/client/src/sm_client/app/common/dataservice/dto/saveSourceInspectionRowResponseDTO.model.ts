import { BaseDTO } from '../dto/baseDTO.model';
import { RiRecord } from '../domain/riRecord.model';
export interface SaveSourceInspectionRowResponseDTO extends BaseDTO {
    siRecord?: RiRecord;
}