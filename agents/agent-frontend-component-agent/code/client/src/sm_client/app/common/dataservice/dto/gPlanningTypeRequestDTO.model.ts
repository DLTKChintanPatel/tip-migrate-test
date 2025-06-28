import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface GPlanningTypeRequestDTO extends BaseRequestDTO {
      planningType?: string;
      planningDesc?: string;
}