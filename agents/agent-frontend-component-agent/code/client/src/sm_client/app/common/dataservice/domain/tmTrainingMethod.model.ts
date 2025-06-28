import { BaseInterface } from "./baseInterface.model";



export interface TmTrainingMethod extends BaseInterface {
     tmTrainingMethodPk?: number;
     trainingMethod?: string;
     trainingMethodDesc?: string;
     businessUnit?: string;
     RStatus?: string;  
     dateRevised?: Date;
     revisedBy?: string;
}