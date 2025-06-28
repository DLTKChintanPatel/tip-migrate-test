import { BaseDTO } from '../dto/baseDTO.model';
import { NcTaskPlanTemplateResponseDTO } from '../dto/ncTaskPlanTemplateResponseDTO.model';
export interface NcTaskPlanTemplatesDTO extends BaseDTO {
    taskPlanTemplates?: NcTaskPlanTemplateResponseDTO[];
    typeTemplateRel?: boolean;
}