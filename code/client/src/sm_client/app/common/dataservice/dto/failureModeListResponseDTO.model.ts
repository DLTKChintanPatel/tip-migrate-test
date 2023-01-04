import { FmeFailureMode } from "../domain/fmeFailureMode.model";
import { BaseDTO } from "./baseDTO.model";

export interface FailureModeListResponseDTO extends BaseDTO {
    failureModeList?: FmeFailureMode[];
}