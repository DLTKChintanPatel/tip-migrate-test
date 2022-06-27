import {BaseDTO} from "./baseDTO.model";
import {GDispCodes} from "../domain/gDispCodes.model";

export interface FindFormDispositionResponseDTO extends BaseDTO {
    dispositionCodeList?: GDispCodes[];
}