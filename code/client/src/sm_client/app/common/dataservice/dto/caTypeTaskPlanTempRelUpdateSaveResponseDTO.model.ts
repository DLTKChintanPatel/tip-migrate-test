import { BaseDTO } from '../dto/baseDTO.model';
import { CaTypeTaskPlanTempRelDTO } from '../dto/caTypeTaskPlanTempRelDTO.model';
export interface CaTypeTaskPlanTempRelUpdateSaveResponseDTO extends BaseDTO {
    caTypeTaskPlanTempRelRecord?: CaTypeTaskPlanTempRelDTO;
}