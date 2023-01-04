import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface WorkShiftFindFormRequestDTO extends BaseRequestDTO {
    workShift?: string;
    workShiftDesc?: string;
}