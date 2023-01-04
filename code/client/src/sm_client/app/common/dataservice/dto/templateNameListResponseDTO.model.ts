import { BaseDTO } from '../dto/baseDTO.model';
import { NcTaskPlanTemplateUpper } from '../domain/ncTaskPlanTemplateUpper.model';
export interface TemplateNameListResponseDTO extends BaseDTO {
    templateNameList?: NcTaskPlanTemplateUpper[];
}