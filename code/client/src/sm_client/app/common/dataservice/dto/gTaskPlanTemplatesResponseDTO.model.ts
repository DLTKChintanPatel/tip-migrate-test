import { BaseDTO } from "./baseDTO.model";
import { GTaskPlanTemplateDTO } from "./gTaskPlanTemplateDTO.model";


export interface GTaskPlanTemplatesResponseDTO extends BaseDTO {
    taskPlanTemplates?: GTaskPlanTemplateDTO[];
}