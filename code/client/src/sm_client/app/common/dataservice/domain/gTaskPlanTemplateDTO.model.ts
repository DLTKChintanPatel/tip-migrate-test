import { GTaskPlanTemplateUpper } from "./gTaskPlanTemplateUpper.model";
import {  GTaskPlanTemplateLowerDetailsDTO } from './gTaskPlanTemplateLowerDetailsDTO.model';


export interface GTaskPlanTemplateDTO {
    gtaskPlanTemplateUpper?: GTaskPlanTemplateUpper;
    gtaskPlanTemplateLower?: GTaskPlanTemplateLowerDetailsDTO[];
}