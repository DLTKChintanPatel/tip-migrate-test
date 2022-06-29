import { BaseInterface } from "./baseInterface.model";


export interface GTaskPlanTemplateLower extends BaseInterface {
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
     stringTaskPlanMtsn?: string;

}