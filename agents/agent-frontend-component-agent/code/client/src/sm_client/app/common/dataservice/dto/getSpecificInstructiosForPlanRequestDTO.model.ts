import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GetSpecificInstructiosForPlanRequestDTO extends BaseRequestDTO {
    planNumber?: number;
    planRevision?: number;
    excludePlanZeroInstructions?: boolean;
}