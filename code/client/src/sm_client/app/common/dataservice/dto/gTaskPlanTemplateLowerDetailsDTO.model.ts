

export interface GTaskPlanTemplateLowerDetailsDTO {
     templateLLSN?: number;
     businessUnit?: string;
     templateULSN?: number;
     taskCode?: string;
     taskDesc?: string;
     taskPlanMtsn?: number;
     attachGrpTaskPlan?: number;
     whoModified?: string;
     dateModified?: Date;
     taskSequence?: number;
     assignTo?: string;
     taskCompletion?: string;
     header?: string;
     riskAssessmentReq?: string;
     isUpdating?: string;
     taskApprovalRequired?: string;
}