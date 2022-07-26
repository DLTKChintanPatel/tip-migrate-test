import { BaseDTO } from '../dto/baseDTO.model';
import { ApqTypeTaskPlanTempRelDTO } from '../dto/apqTypeTaskPlanTempRelDTO.model';
export interface ApqTypeTaskPlanTempRelListResponseDTO extends BaseDTO {
    apqTypeTaskPlanTempRelList?: ApqTypeTaskPlanTempRelDTO[];
}