import { BaseDTO } from '../dto/baseDTO.model';
import { ReceivingInspectionRecordDTO } from '../dto/receivingInspectionRecordDTO.model';
export interface RIListResponseDTO extends BaseDTO {
    riRecords?: ReceivingInspectionRecordDTO[];
    totalCount?: number;
    queryResultKey?: string;
}