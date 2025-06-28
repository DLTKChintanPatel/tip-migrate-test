import { BaseDTO } from '../dto/baseDTO.model';
import { CmTypeTaskPlanTempRelDTO } from '../dto/cmTypeTaskPlanTempRelDTO.model';
export interface CmTypeTaskPlanTempRelListResponseDTO extends BaseDTO {
    cmTypeTaskPlanTempRelList?: CmTypeTaskPlanTempRelDTO[];
}