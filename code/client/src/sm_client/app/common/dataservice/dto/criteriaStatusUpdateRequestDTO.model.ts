import { BaseRequestDTO } from "./baseRequestDTO.model";
import { GOperationStatus } from "../domain/gOperationStatus.model";

export interface CriteriaStatusUpdateRequestDTO extends BaseRequestDTO {
    criteriaStatus?: GOperationStatus;
    isNew?: boolean;
}