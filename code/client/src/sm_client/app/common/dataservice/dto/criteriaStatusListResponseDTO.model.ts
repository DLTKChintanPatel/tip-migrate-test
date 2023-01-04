import { BaseDTO } from './baseDTO.model';
import { GOperationStatus } from '../domain/gOperationStatus.model';

export interface CriteriaStatusListResponseDTO extends BaseDTO {
    criteriaStatusList?: (GOperationStatus) [];
}