import { BaseDTO } from "./baseDTO.model";
import { GOperationStatusHist } from '../domain/gOperationStatusHist.model';

export interface CriteriaStatusHistResponseDTO extends BaseDTO {
    criteriaStatusHist?: (GOperationStatusHist) [];
}