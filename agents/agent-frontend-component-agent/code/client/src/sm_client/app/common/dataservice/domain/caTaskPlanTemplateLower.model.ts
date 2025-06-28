import { BaseInterface } from './baseInterface.model';
export interface CaTaskPlanTemplateLower extends BaseInterface {
    caTaskPlanTemplateLowPk?: number;
    templateLlsn?: number;
    businessUnit?: string;
    templateUlsn?: number;
    correctCode?: string;
    correctLongDesc?: string;
    taskPlanMtsn?: number;
    attachGrpTaskPlan?: number;
    whoModified?: string;
    dateModified?: Date;
    taskSequence?: number;
    assignTo?: string;
    taskPlanString?: string;
}