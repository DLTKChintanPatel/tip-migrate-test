import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ApqTaskPlanListRequestDTO extends BaseRequestDTO {
    apqsn?: number;
}