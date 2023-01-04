import { NcTaskPlanTemplateUpper } from '../domain/ncTaskPlanTemplateUpper.model';
import { NcTaskPlanTemplateLower } from '../domain/ncTaskPlanTemplateLower.model';
export interface NcTaskPlanTemplateResponseDTO {
    ncTaskPlanTemplateUpper?: NcTaskPlanTemplateUpper;
    NcTaskPlanTemplateLower?: NcTaskPlanTemplateLower[];
}