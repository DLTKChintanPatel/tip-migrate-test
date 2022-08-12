import { DomainBase } from '../domain/domainBase.model';
export interface NcTaskPlanTemplateLower extends DomainBase {
    ncTaskPlanTemplateLowPk?: number;
    templateLlsn?: number;
    businessUnit?: string;
    templateUlsn?: number;
    taskCode?: string;
    taskDesc?: string;
    taskPlanMtsn?: number;
    attachGrpTaskPlan?: number;
    whoModified?: string;
    dateModified?: Date;
    taskSequence?: number;
    skillLevel?: string;
    preventPriorTaskEditSeq?: string;
    taskPlanType?: string;
    assignTo?: string;
    taskPlanMtsnText?: string;
}