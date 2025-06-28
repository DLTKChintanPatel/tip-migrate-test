import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { CmTypeTaskPlanTempRelDTO } from '../dto/cmTypeTaskPlanTempRelDTO.model';
export interface CmTypeTaskPlanTempRelUpdateSaveRequestDTO extends BaseRequestDTO {
    cmTypeTaskPlanTempRelRecord?: CmTypeTaskPlanTempRelDTO;
}