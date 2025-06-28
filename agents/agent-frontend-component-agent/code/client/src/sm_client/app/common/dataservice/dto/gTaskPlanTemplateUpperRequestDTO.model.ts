import { RequestDTO } from '../dto/requestDTO.model';
import { GTaskPlanTemplateLower } from '../domain/gTaskPlanTemplateLower.model';
export interface GTaskPlanTemplateUpperRequestDTO extends RequestDTO {
    templateULSN?: number;
    templateName?: string;
    templateDesc?: string;
    rstatus?: string;
    businessUnit?: string;
    appliesToDM?: string;
    dateModified?: string;
    whoModified?: string;
    isDeleted?: boolean;
    gtaskPlanTemplateLower?: GTaskPlanTemplateLower[];
    appliesToAPQ?: string;
    appliesToCM?: string;
    queryLbu?: boolean;
}