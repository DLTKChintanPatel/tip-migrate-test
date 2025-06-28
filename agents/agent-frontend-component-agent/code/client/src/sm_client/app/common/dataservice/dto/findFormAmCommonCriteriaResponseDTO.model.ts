import {BaseDTO} from "./baseDTO.model";
import {AmCommCrit} from "../domain/amCommCrit.model";

export interface FindFormAmCommonCriteriaResponseDTO extends BaseDTO {
    commonCriteriaList?: AmCommCrit [];
}
