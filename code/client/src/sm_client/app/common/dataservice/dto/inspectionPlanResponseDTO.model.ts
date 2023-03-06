import { BaseDTO } from '../dto/baseDTO.model';
import { InspectionPlanDTO } from '../dto/inspectionPlanDTO.model';
export interface InspectionPlanResponseDTO extends BaseDTO {
    inspectionPlans?: InspectionPlanDTO[];
}