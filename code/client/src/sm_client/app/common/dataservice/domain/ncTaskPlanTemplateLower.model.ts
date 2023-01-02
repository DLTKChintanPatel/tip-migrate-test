import { BaseInterface } from './baseInterface.model';
export interface NcTaskPlanTemplateLower extends BaseInterface {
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