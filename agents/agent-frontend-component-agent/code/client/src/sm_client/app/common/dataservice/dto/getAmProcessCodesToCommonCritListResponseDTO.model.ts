import {BaseDTO} from "./baseDTO.model";
import {AmProcessToCrit} from "../domain/amProcessToCrit.model";

export interface GetAmProcessCodesToCommonCritListResponseDTO extends BaseDTO{
    processCodesToCommonCritList?: AmProcessToCrit[];
}