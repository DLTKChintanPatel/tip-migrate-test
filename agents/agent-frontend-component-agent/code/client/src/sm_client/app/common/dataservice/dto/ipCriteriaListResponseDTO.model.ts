import { BaseDTO } from '../dto/baseDTO.model';
import { InspectionSaveCritDTO } from '../dto/inspectionSaveCritDTO.model';
export interface IpCriteriaListResponseDTO extends BaseDTO {
    inspectionCriteria?: InspectionSaveCritDTO;
}