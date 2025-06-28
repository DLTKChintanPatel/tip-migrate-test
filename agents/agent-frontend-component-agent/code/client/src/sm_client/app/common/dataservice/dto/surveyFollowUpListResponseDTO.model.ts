import { TmSurveyFreq } from "../domain/tmSurveyFreq.model";
import { BaseDTO } from "./baseDTO.model";



export interface SurveyFollowUpListResponseDTO extends BaseDTO {
    surveyFollowUpList?: TmSurveyFreq[];
}