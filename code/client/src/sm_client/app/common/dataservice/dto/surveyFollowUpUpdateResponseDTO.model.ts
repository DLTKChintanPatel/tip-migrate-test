import { TmSurveyFreq } from "../domain/tmSurveyFreq.model";
import { BaseDTO } from "./baseDTO.model";



export interface SurveyFollowUpUpdateResponseDTO extends BaseDTO {
    surveyFollowUpRecord?: TmSurveyFreq;
}