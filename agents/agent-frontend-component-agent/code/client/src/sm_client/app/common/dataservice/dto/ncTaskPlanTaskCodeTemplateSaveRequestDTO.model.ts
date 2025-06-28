import { TaskPlanTemplateLowerDTO } from '../dto/taskPlanTemplateLowerDTO.model';
export interface NcTaskPlanTaskCodeTemplateSaveRequestDTO {
    taskPlanTemplateLowerData?: TaskPlanTemplateLowerDTO[];
    templateUlsn?: number;
    oldRecordKey?: number;
}