import { BaseRequestDTO } from "./baseRequestDTO.model";



export interface SurveyFollowUpListRequestDTO extends BaseRequestDTO {
     surveyFreq?: string;
     surveyFreqDesc?: string;
}