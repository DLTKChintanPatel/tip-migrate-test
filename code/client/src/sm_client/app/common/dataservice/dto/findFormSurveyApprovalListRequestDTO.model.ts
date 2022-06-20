import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface FindFormSurveyApprovalListRequestDTO extends BaseRequestDTO {
     appClass?: string;
     appDescription?: string;
}