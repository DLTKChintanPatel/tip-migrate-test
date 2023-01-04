import { BaseDTO } from "./baseDTO.model";
import { GCauseCodes } from "../domain/gCauseCodes.model";

export interface FindFormCauseCodeResponseDTO extends BaseDTO {
    causeCodeList?: (GCauseCodes)[];
}