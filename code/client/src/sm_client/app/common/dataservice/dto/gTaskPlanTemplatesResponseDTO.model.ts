import { GTaskPlanTemplateDTO } from "../domain/gTaskPlanTemplateDTO.model";
import { BaseDTO } from "./baseDTO.model";


export interface GTaskPlanTemplatesResponseDTO extends BaseDTO {
    taskPlanTemplates?: GTaskPlanTemplateDTO[];
}