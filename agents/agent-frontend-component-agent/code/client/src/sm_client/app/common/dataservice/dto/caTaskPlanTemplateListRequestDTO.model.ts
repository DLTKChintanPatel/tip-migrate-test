import { BaseRequestDTO } from './baseRequestDTO.model';

export interface CaTaskPlanTemplateListRequestDTO extends BaseRequestDTO {
    templateName?: string;
    templateDesc?: string;
}