import { BaseDTO } from "./baseDTO.model";
import { GWorkDays } from "../domain/gWorkDays.model";

export interface WorkDaysResponseDTO extends BaseDTO {
    records?: (GWorkDays)[];
}