import { TmWorkShift } from "../domain/tmWorkShift.model";
import { BaseDTO } from "./baseDTO.model";

export interface WorkShiftFindFormResponseDTO extends BaseDTO {
    workShiftList?: (TmWorkShift)[];
}