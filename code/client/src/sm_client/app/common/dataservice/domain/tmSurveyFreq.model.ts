import { BaseInterface } from "./baseInterface.model";



export interface TmSurveyFreq extends BaseInterface {
     tmSurveyFreqPk?: number;
     surveyFreq?: string;
     surveyFreqDesc?: string;
     businessUnit?: string;
     RStatus?: string;
     dateRevised?: Date;
     revisedBy?: string;
}