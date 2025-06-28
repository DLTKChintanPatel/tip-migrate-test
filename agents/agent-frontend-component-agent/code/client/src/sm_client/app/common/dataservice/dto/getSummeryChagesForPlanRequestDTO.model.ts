import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GetSummeryChagesForPlanRequestDTO extends BaseRequestDTO {
    planNumber?: number;
    planRevision?: number;
}