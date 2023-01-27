import {BaseDTO} from "./baseDTO.model";
import {OperationCodeToCommonCriteriaResponseDTO} from "./OperationCodeToCommonCriteriaResponseDTO.model";

export interface OperationCodeToCommonCriteriaResponseListDTO extends  BaseDTO{
     criteriaList ?: OperationCodeToCommonCriteriaResponseDTO[];
}
