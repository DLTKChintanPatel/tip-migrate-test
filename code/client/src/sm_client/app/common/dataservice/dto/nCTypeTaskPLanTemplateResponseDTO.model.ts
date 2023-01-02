import { BaseDTO } from '../dto/baseDTO.model';
import { NcTypeTaskPlanTemplate } from '../domain/ncTypeTaskPlanTemplate.model';
export interface NCTypeTaskPLanTemplateResponseDTO extends BaseDTO {
    ncTypeTaskPlanTemplates?: NcTypeTaskPlanTemplate[];
}