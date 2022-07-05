import { TmSurveyFreq } from "../domain/tmSurveyFreq.model";
import { BaseRequestDTO } from "./baseRequestDTO.model";



export interface SurveyFollowUpUpdateRequestDTO extends BaseRequestDTO {
   surveyFollowUpRecord?: TmSurveyFreq;
   isNew?: boolean;
   reactivating?: boolean;
}