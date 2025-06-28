import {OperationToCommonCriteriaRequestDTO} from "./OperationToCommonCriteriaRequestDTO.model";
import {BaseDTO} from "./baseDTO.model";

export interface OperationToCommonCriteriaListRequestDTO extends BaseDTO{
    businessUnit ?: string;
    opToCritList?: OperationToCommonCriteriaRequestDTO[];
}
