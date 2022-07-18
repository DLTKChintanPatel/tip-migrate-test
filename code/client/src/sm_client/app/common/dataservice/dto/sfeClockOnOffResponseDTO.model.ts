import { BaseDTO } from "./baseDTO.model";
import { SfeClock } from "../domain/sfeClock.model";

export interface SfeClockOnOffResponseDTO extends BaseDTO {
    success?: boolean;
    clockedOnOperation?: string;
    clockedOnOperationStatus?: string;
    clockedOnOperationStatusChanged?: boolean;
    clockedOnOperationWorkOrder?: string;
    updatedSfeClockData?: SfeClock;
}
