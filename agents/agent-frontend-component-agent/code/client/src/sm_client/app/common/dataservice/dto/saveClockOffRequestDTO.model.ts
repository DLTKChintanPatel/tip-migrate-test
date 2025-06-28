import { BaseRequestDTO } from "./baseRequestDTO.model";
import { SfeClock } from '../domain/sfeClock.model';

export interface SaveClockOffRequestDTO extends BaseRequestDTO {
    sfeClockList?: (SfeClock)[];
}