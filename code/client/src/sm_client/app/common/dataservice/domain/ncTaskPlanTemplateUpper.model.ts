import { DomainBase } from '../domain/domainBase.model';
import { NcTaskPlanTemplateLower } from '../domain/ncTaskPlanTemplateLower.model';
export interface NcTaskPlanTemplateUpper extends DomainBase {
    ncTaskPlanTemplateUppPk?: number;
    templateUlsn?: number;
    templateName?: string;
    templateDesc?: string;
    businessUnit?: string;
    whoModified?: string;
    dateModified?: string;
    lowerList?: NcTaskPlanTemplateLower[];
}