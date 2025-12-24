import { BaseDTO } from './baseDTO.model';
import { CaTaskPlanTemplateResponseDTO } from './caTaskPlanTemplateResponseDTO.model';

export interface CaTaskPlanTemplateDTO extends BaseDTO {
    taskPlanTemplates?: CaTaskPlanTemplateResponseDTO[];
}