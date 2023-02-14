
import { BaseInterface } from '../domain/baseInterface.model';

export interface GTaskPlanTemplateLowerDetailsDTO extends BaseInterface {
     templateLLSN?: number;
     businessUnit?: string;
     templateULSN?: number;
     taskCode?: string;
     taskDesc?: string;
     taskPlanMtsn?: number;
     attachGrpTaskPlan?: number;
     whoModified?: string;
     dateModified?: string;
     taskSequence?: number;
     assignTo?: string;
     taskCompletion?: string;
     header?: string;
     riskAssessmentReq?: string;
     isUpdating?: string;
     taskApprovalRequired?: string;
}