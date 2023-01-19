import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface OperationToCommonCriteriaRequestDTO{
      ipOperationToCritPk ?: number;
      operationCode ?: string;
      criteriaCode ?: string;
      critCodeOrder ?: number;
      businessUnit ?: string;
      warehouse ?: string;
      loginId ?: string;
      rStatus ?: boolean;
      isNew ?: boolean;
      originatingBusinessUnit ?: string;
    }
