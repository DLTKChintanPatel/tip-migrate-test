import { CmTaskPlan } from '../domain/cmTaskPlan.model';
export interface CmTaskPlanDTO extends CmTaskPlan {
    taskCompleting?: string;
    taskReopening?: string;
    existInDb?: string;
    index?: number;
    taskPlanText?: string;
    taskResultText?: string;
    isExpanded?: boolean;
}