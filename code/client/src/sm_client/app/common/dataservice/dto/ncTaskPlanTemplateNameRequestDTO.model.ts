import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface NcTaskPlanTemplateNameRequestDTO extends BaseRequestDTO {
    templateUlsn?: number;
}