import { BaseRequestDTO } from "./baseRequestDTO.model";
import { GWorkDays } from "../domain/gWorkDays.model";

export interface WorkDayRequestDTO extends BaseRequestDTO {
    workDay?: GWorkDays;
}