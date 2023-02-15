import { BaseDTO } from '../dto/baseDTO.model';
import { CmTypeTaskPlanTempRelDTO } from '../dto/cmTypeTaskPlanTempRelDTO.model';
export interface CmTypeTaskPlanTempRelUpdateSaveResponseDTO extends BaseDTO {
    cmTypeTaskPlanTempRelRecord?: CmTypeTaskPlanTempRelDTO;
}