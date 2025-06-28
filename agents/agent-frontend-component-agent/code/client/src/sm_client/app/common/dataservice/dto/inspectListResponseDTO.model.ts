import { BaseDTO } from '../dto/baseDTO.model';
import { IPInspectRecord } from '../dto/iPInspectRecord.model';
export interface InspectListResponseDTO extends BaseDTO {
    records?: IPInspectRecord[];
    totalCount?: number;
}