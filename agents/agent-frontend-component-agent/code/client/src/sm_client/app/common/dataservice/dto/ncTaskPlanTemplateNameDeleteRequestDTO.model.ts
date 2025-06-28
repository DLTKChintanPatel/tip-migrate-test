import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface NcTaskPlanTemplateNameDeleteRequestDTO extends BaseRequestDTO {
    ncTaskPlanTemplateUppPk?: number;
    templateUlsn?: number;
}