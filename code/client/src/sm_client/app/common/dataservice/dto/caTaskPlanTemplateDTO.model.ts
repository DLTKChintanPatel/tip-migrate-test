import { BaseDTO } from './baseDTO.model';
import { CaTaskPlanTemplateResponseDTO } from './CaTaskPlanTemplateResponseDTO.model';

export interface CaTaskPlanTemplateDTO extends BaseDTO {
    taskPlanTemplates?: CaTaskPlanTemplateResponseDTO[];
}