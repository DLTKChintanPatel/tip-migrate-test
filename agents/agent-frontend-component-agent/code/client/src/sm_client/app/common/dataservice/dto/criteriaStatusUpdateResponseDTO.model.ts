import { BaseDTO } from "./baseDTO.model";
import { GOperationStatus } from "../domain/gOperationStatus.model";
export interface CriteriaStatusUpdateResponseDTO extends BaseDTO {
    criteriaStatus?: GOperationStatus;
}