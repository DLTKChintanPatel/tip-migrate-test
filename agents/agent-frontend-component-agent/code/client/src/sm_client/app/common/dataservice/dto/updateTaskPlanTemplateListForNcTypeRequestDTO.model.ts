import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { TaskPlanTemplateForNcTypeDTO } from '../dto/taskPlanTemplateForNcTypeDTO.model';
export interface UpdateTaskPlanTemplateListForNcTypeRequestDTO extends BaseRequestDTO {
    taskPlanTemplateList?: TaskPlanTemplateForNcTypeDTO[];
}