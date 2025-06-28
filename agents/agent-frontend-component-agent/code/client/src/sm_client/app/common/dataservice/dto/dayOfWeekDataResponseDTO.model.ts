import { BaseDTO } from "./baseDTO.model";
import { GAgeHours } from '../domain/gAgeHours.model';

export interface DayOfWeekDataResponseDTO extends BaseDTO {
    dayOfWeekList?: (GAgeHours)[];
}