import { GManufacturingPlan } from "../domain/gManufacturingPlan.model";
import { BaseDTO } from "./baseDTO.model";

export interface ManufacturingPlanResponseDTO extends BaseDTO {
    gManufacturingPlan?: GManufacturingPlan;
}