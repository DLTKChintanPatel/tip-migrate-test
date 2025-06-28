import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { ApqTypeTaskPlanTempRelDTO } from '../dto/apqTypeTaskPlanTempRelDTO.model';
export interface ApqTypeTaskPlanTempRelUpdateSaveRequestDTO extends BaseRequestDTO {
    apqTypeTaskPlanTempRelRecord?: ApqTypeTaskPlanTempRelDTO;
}