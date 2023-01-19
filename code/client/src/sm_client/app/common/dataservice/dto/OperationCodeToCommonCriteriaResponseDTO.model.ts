import {BaseRequestDTO} from "./baseRequestDTO.model";
import {BaseDTO} from "./baseDTO.model";

export interface OperationCodeToCommonCriteriaResponseDTO extends BaseDTO{
      criteriaCode ?: string;
      description?: string;
      critCodeOrder?: number;
      warehouse ?: string;
      revisedBy ?: string;
      dateRevised ?: string;
      originatingBusinessUnit ?: string;
      businessUnit ?: string;
      ipOperationToCritPk?: number;
      critDesc?: string;
      operationCode?: string;
      rStatus?: string;
      loginId?: string;
      isNew?: boolean;
}
