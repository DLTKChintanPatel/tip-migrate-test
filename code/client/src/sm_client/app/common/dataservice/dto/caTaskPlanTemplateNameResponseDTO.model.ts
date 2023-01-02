import { BaseDTO } from '../dto/baseDTO.model';
import { CaTaskPlanTemplateLowerDTO } from '../dto/caTaskPlanTemplateLowerDTO.model';
export interface CaTaskPlanTemplateNameResponseDTO extends BaseDTO {
    taskPlanTemplateNameData?: CaTaskPlanTemplateLowerDTO[];
}