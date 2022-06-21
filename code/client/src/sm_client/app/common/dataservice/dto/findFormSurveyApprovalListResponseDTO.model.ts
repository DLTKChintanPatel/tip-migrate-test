import { BaseDTO } from "./baseDTO.model";
import { GAppClass } from "../domain/gAppClass.model";

export interface FindFormSurveyApprovalListResponseDTO extends BaseDTO {
    surveyApprovalList?: GAppClass[];
}