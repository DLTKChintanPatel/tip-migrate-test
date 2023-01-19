import { BaseDTO } from '../dto/baseDTO.model';
import { GTaskPlanTemplateUpper } from '../domain/gTaskPlanTemplateUpper.model';
export interface GTaskPlanTemplateUpperResponseDTO extends BaseDTO {
    taskTemplate?: GTaskPlanTemplateUpper;
    isNew?: boolean;
    businessUnit?: string;
    isReactivating?: boolean;
}