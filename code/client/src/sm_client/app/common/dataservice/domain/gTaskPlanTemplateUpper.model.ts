import { BaseInterface } from "./baseInterface.model";
import { GTaskPlanTemplateLower } from "./gTaskPlanTemplateLower.model";


export interface  GTaskPlanTemplateUpper extends BaseInterface {
     templateULSN?: number;
     templateName?: string;
     templateDesc?: string;
     RStatus?: string;
     businessUnit?: string;
     appliesToDM?: string;
     dateModified?: Date;
     whoModified?: string;
     appliesToAPQ?: string;
     appliesToCM?: string;
     gtaskPlanTemplateLower?: GTaskPlanTemplateLower[];
}