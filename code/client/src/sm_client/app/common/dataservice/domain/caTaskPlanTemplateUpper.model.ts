import { DomainBase } from '../domain/domainBase.model';
import { CaTaskPlanTemplateLower } from '../domain/caTaskPlanTemplateLower.model';
export interface CaTaskPlanTemplateUpper extends DomainBase {
    caTaskPlanTemplateUppPk?: number;
    templateUlsn?: number;
    templateName?: string;
    templateDesc?: string;
    businessUnit?: string;
    whoModified?: string;
    dateModified?: string;
    caTaskPlanTemplateLowerList?: CaTaskPlanTemplateLower[];
}