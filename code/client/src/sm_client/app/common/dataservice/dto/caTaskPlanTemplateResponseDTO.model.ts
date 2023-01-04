import { CaTaskPlanTemplateUpperDTO } from "./caTaskPlanTemplateUpperDTO.model";
import { CaTaskPlanTemplateLowerDTO } from './caTaskPlanTemplateLowerDTO.model';

export interface CaTaskPlanTemplateResponseDTO {
    taskPlanTemplateUpper?: CaTaskPlanTemplateUpperDTO;
    taskPlanTemplateLower?: CaTaskPlanTemplateLowerDTO[];
}