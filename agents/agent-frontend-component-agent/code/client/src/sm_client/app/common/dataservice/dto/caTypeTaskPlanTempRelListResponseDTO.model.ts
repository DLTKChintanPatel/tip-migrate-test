import { BaseDTO } from '../dto/baseDTO.model';
import { CaTypeTaskPlanTempRelDTO } from '../dto/caTypeTaskPlanTempRelDTO.model';
export interface CaTypeTaskPlanTempRelListResponseDTO extends BaseDTO {
    caTypeTaskPlanTempRelList?: CaTypeTaskPlanTempRelDTO[];
}