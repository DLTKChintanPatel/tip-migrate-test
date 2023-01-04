import {BaseDTO} from "./baseDTO.model";
import {GtCommCrit} from "../domain/gtCommCrit.model";

export interface GtCommCritResponseDTO extends BaseDTO {
    commCrit?: GtCommCrit;
    gtCommCritList?: GtCommCrit[];
}