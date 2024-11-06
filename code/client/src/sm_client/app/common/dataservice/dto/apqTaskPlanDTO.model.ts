import { ApqTaskPlan } from '../domain/apqTaskPlan.model';
export interface ApqTaskPlanDTO extends ApqTaskPlan {
    taskCompleting?: string;
    taskReopening?: string;
    existInDb?: string;
    index?: number;
    taskPlanText?: string;
    taskResultText?: string;
    isExpanded?: boolean;
}