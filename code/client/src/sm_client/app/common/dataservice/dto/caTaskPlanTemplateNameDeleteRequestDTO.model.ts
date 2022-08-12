import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CaTaskPlanTemplateNameDeleteRequestDTO extends BaseRequestDTO {
    caTaskPlanTemplateUppPk?: number;
    templateUlsn?: number;
}