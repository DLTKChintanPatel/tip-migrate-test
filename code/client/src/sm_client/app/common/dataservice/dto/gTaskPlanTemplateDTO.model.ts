import { GTaskPlanTemplateUpper } from "../domain/gTaskPlanTemplateUpper.model";
import {  GTaskPlanTemplateLowerDetailsDTO } from './gTaskPlanTemplateLowerDetailsDTO.model';


export interface GTaskPlanTemplateDTO {
    gtaskPlanTemplateUpper?: GTaskPlanTemplateUpper;
    gtaskPlanTemplateLower?: GTaskPlanTemplateLowerDetailsDTO[];
}