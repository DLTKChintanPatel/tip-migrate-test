import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface GTaskCodeRequestDTO extends BaseRequestDTO {
    taskCode?: string,
    taskDesc?: string,
    taskPlanMtsn?: string,
    attachGrpTaskPlan?: number,
    rstatus?: string,
    businessUnit?: string,
    appliesToDM?: string,
    taskPlanCompletion?: string,
    newRecord?: boolean,
    isDeleted?: boolean,
    isUpdate?: boolean,
    appliesToAPQ?: string,
    header?: string,
    riskAssesmentRequired?: string,
    alwScheduleStatImpactApq?: string,
    appliesToCM?: string,
    taskApprovalRequired?: string,
    queryLbu ?: boolean
}