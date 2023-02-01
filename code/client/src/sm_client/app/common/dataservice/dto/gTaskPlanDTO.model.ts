
export interface GTaskPlanDTO {
    index?: number;
    isExistInDb?: boolean;
    resultsText?: string;
    taskPlanText?: string;
    taskPlanType?: string;
    tpsn?: number;
    businessUnit?: string;
    parentTpsn?: number;
    sn?: number;
    moduleType?: string;
    taskCode?: string;
    taskDesc?: string;
    taskPlanMtsn?: number;
    attachGrpTaskPlan?: number;
    isTaskPlanTextRevised?: string;
    assignTo?: string;
    daysRequired?: number;
    dateActionDue?: string;
    dateExtended?: string;
    extendedBy?: string;
    dateVerified?: string;
    verifiedBy?: string;
    nextEscDate?: string;
    lastEscLoginid?: string;
    revision?: number;
    whoModified?: string;
    dateModified?: string;
    taskId?: number;
    predecessorId?: number;
    escsn?: number;
    taskSequence?: number;
    taskResultMtsn?: number;
    attachGrpTaskResult?: number;
    isTaskResultTextRevised?: string;
    header?: string;
}