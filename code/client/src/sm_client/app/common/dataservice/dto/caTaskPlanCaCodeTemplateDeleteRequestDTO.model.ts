import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CaTaskPlanCaCodeTemplateDeleteRequestDTO extends BaseRequestDTO {
    caTaskPlanTemplateLowPk?: number;
    templateUlsn?: number;
}