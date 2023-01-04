
import { BaseInterface } from "./baseInterface.model";

export interface TmTrainingType extends BaseInterface {
     tmTrainingTypePk?: number;
     trainingType?: string;
     businessUnit?: string;
     trainingTypeDesc?: string;
     RStatus?: string;
     dateRevised?: Date;
     revisedBy?: string;
}