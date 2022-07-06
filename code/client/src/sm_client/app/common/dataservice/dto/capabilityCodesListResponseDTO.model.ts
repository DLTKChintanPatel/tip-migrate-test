import {BaseDTO} from "./baseDTO.model";
import {SrPCodeStatus} from "../domain/srPCodeStatus.model";

export interface CapabilityCodesListResponseDTO extends BaseDTO {
    capabilityCodes?: SrPCodeStatus[];
}