import {BaseDTO} from "./baseDTO.model";
import {RiCommCrit} from "../domain/riCommCrit.model";
import {RiCommCritHist} from "../domain/riCommCritHist.model";

export interface RiCommonCritListResponseDTO extends BaseDTO {
    riCommCritList?: RiCommCrit [];
    riCommCritHistList?: RiCommCritHist [];
}