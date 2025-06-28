import { BaseInterface } from "./baseInterface.model";

export interface GTaskCode extends BaseInterface {
    taskCode?: string;
    taskDesc?: string;
    taskPlanMtsn?: number;
    attachGrpTaskPlan?: number;
    RStatus?: string;
    businessUnit?: string;
    appliesToDM?: string;
    taskPlanCompletion?: string;
    stringTaskPlanMtsn?: string;
    whoModified?: string;
    dateModified?: string;
    appliesToAPQ?: string;
    header?: string;
    riskAssesmentRequired?: string;
    alwScheduleStatImpactApq?: string;
    appliesToCM?: string;
    taskApprovalRequired?: string;
}