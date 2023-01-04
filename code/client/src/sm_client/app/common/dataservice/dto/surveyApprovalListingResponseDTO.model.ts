import {BaseDTO} from "./baseDTO.model";
import {GAppClass} from "../domain/gAppClass.model";

export interface SurveyApprovalListingResponseDTO extends BaseDTO {
    gAppClass?: GAppClass[];
}