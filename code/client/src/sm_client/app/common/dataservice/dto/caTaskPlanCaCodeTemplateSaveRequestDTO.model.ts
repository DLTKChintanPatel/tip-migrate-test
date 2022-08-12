import { CaTaskPlanTemplateLowerDTO } from '../dto/caTaskPlanTemplateLowerDTO.model';
export interface CaTaskPlanCaCodeTemplateSaveRequestDTO {
    taskPlanTemplateLowerData?: CaTaskPlanTemplateLowerDTO[];
    templateUlsn?: number;
    oldRecordKey?: number;
    businessUnit?: string;
    queryLbu?: boolean;
}