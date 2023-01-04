import { BaseInterface } from "./baseInterface.model";

export interface NcTaskCodeDTO extends BaseInterface {
    ncTaskCodePk?: number;
    taskCode?: string;
    taskDesc?: string;
    taskPlanMtsn?: number;
    attachGrpTaskPlan?: number;
    rstatus?: string;
    businessUnit?: string;
    skillLevel?: string;
    preventPriorTaskEditSeq?: string;
    taskPlanType?: string;
    memoText?: string;
}