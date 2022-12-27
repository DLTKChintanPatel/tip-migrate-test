import { BaseDTO } from '../dto/baseDTO.model';
import { RICriteriaRecordDTO } from '../dto/rICriteriaRecordDTO.model';
export interface RICriteriaListResponseDTO extends BaseDTO {
    riCriteriaRecords?: RICriteriaRecordDTO[];
    sourceInspection?: string;
    criterionFailedCritList?: string[];
    failedCritList?: string[];
    passedCritList?: string[];
}