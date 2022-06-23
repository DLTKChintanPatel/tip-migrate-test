import {BaseDTO} from "./baseDTO.model";
import {GManufacturingPlan} from "../domain/gManufacturingPlan.model";

export interface ManufacturingPlanListResponseDTO extends BaseDTO {
    manufacturingPlanList?: GManufacturingPlan [];
}