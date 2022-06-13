import { BaseRequestDTO } from "./baseRequestDTO.model";
import { GOperationStatus } from "../domain/gOperationStatus.model";

export interface CriteriaStatusDeleteOrReactivateRequestDTO extends BaseRequestDTO {
    criteriaStatus?: GOperationStatus;
}