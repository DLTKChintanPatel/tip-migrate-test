import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface FmeTaskPlanListRequestDTO extends BaseRequestDTO {
    fmesn?: number;
}