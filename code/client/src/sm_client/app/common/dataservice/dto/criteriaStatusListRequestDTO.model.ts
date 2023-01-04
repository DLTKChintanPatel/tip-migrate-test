import { BaseRequestDTO } from './baseRequestDTO.model';
import { GOperationStatus } from "../domain/gOperationStatus.model";

export interface CriteriaStatusListRequestDTO extends BaseRequestDTO {
    criteriaStatus?: GOperationStatus;
}