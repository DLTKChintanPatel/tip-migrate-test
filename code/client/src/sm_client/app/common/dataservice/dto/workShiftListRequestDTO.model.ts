import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface WorkShiftListRequestDTO extends BaseRequestDTO {
    workShift?: string;
    workShiftDesc?: string;
    includeChild?: boolean;
}