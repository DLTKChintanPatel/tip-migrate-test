import { BaseDTO } from '../dto/baseDTO.model';
import { TaskPlanTemplateLowerDTO } from '../dto/taskPlanTemplateLowerDTO.model';
export interface NcTaskPlanTemplateNameResponseDTO extends BaseDTO {
    taskPlanTemplateNameData?: TaskPlanTemplateLowerDTO[];
}