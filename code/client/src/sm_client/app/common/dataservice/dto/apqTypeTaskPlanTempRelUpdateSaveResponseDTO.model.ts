import { BaseDTO } from './baseDTO.model';
import { ApqTypeTaskPlanTempRelDTO } from '../dto/apqTypeTaskPlanTempRelDTO.model';
export interface ApqTypeTaskPlanTempRelUpdateSaveResponseDTO extends BaseDTO {
    apqTypeTaskPlanTempRelRecord?: ApqTypeTaskPlanTempRelDTO;
}