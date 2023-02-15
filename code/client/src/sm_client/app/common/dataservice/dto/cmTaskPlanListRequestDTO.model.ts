import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CmTaskPlanListRequestDTO extends BaseRequestDTO {
    cmsn?: number;
}