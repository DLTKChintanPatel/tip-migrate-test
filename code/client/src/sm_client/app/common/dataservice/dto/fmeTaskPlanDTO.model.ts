import { FmeTaskPlan } from '../domain/fmeTaskPlan.model';
export interface FmeTaskPlanDTO extends FmeTaskPlan {
    taskCompleting?: string;
    taskReopening?: string;
    existInDb?: string;
    index?: number;
    caStatus?: string;
    isDateExtendedUpdated?: boolean;
    operationGroupId?: number;
    effectsGroupId?: number;
    causesGroupId?: number;
}