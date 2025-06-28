import { BaseDTO } from '../dto/baseDTO.model';
import { TaskPlanTemplateForNcTypeDTO } from '../dto/taskPlanTemplateForNcTypeDTO.model';
export interface GetTaskPlanTemplateListForNcTypeResponseDTO extends BaseDTO {
    taskPlanTemplateList?: TaskPlanTemplateForNcTypeDTO[];
}