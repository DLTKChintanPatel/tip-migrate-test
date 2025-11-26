import { BaseDTO } from "./baseDTO.model";
import { SfeClock } from "../domain/sfeClock.model";
import { SfeClockSubDTO } from "../domain/sfeClockSubDTO.model";

export interface SFEClockResponseDTO extends BaseDTO {
    sfeClockList?: (SfeClock)[];
    sfeClockData?: (SfeClockSubDTO)[];
}
