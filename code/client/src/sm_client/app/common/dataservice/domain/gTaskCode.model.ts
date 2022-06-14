import { BaseInterface } from "./baseInterface.model";

export class GTaskCode implements BaseInterface{
    taskCode?: string;
    taskDesc?: string;
    taskPlanMtsn?: number;
    attachGrpTaskPlan?: number;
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
    RStatus?: string;
    businessUnit?: string;
    
}