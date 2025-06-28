import { BaseDTO } from '../dto/baseDTO.model';
import { GTaskPlanTemplateUpper } from '../domain/gTaskPlanTemplateUpper.model';
export interface GTaskPlanTemplateListResponseDTO extends BaseDTO {
    gtaskPlanTemplateUpper?: GTaskPlanTemplateUpper[];
}