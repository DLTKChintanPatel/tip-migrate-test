import {BaseDTO} from "./baseDTO.model";
import {GtCommCrit} from "../domain/gtCommCrit.model";
import { GtCommCritHistResponseDTO } from "./gtCommCritHistResponseDTO.model";

export interface GtCommCritResponseDTO extends BaseDTO {
    commCrit?: GtCommCrit;
    gtCommCritList?: GtCommCrit[];
    gtCommCritHistList?: GtCommCritHistResponseDTO[]
}