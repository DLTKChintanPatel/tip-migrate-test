import { GAgeHours } from "../domain/gAgeHours.model";
import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface SaveDayOfWeekRequestDTO extends BaseRequestDTO {
    gAgeHours?: GAgeHours;
}