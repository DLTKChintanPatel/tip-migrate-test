import { FmePreventionControl } from "../domain/fmePreventionControl.model";
import { BaseDTO } from "./baseDTO.model";

export interface PreventionControlListResponseDTO extends BaseDTO {
    preventionControlList?: (FmePreventionControl) [];
}