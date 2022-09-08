import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GetTaskPlanTemplateListForNcTypeRequestDTO extends BaseRequestDTO {
    ncType?: string;
}