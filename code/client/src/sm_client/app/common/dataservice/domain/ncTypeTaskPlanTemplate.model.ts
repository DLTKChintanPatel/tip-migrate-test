import { DomainBase } from '../domain/domainBase.model';
export interface NcTypeTaskPlanTemplate extends DomainBase {
    ncTypeTaskPlanTemplatePk?: number;
    ncType?: string;
    templateName?: string;
    disposition?: string;
    businessUnit?: string;
    dateModified?: string;
    whoModified?: string;
}