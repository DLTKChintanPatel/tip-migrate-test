import { BaseDTO } from "./baseDTO.model";
import { GCauseCodes } from "../domain/gCauseCodes.model";

export interface CauseCodeUpdateResponseDTO extends BaseDTO {
    causeRecord?: GCauseCodes;
}