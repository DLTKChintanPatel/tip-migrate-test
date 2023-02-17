import { BaseDTO } from '../dto/baseDTO.model';
import { WorkOrderManufacturingDTO } from '../dto/workOrderManufacturingDTO.model';
export interface WorkOrderAssociatedPlanResponseDTO extends BaseDTO {
    mfgPlan?: WorkOrderManufacturingDTO;
}