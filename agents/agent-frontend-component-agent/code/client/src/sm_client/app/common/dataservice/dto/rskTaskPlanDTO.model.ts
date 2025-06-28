import { RskTaskPlan } from '../domain/rskTaskPlan.model';
export interface RskTaskPlanDTO extends RskTaskPlan {
    taskCompleting?: string;
    taskReopening?: string;
    existInDb?: string;
    index?: number;
    caStatus?: string;
    taskPlanText?: string;
    taskPlanMtsnToDelete?: number;
    isDateExtendedUpdated?: boolean;
}