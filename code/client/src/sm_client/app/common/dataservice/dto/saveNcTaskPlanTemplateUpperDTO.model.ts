import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface SaveNcTaskPlanTemplateUpperDTO extends BaseRequestDTO {
    ncTaskPlanTemplateUppPk?: number;
    templateUlsn?: number;
    templateName?: string;
    templateDesc?: string;
    businessUnit?: string;
    whoModified?: string;
    dateModified?: string;
    LastQueriedTemplateName?: string;
    LastQueriedTemplateDesc?: string;
}