import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { CaTypeTaskPlanTempRelDTO } from '../dto/caTypeTaskPlanTempRelDTO.model';
export interface CaTypeTaskPlanTempRelUpdateSaveRequestDTO extends BaseRequestDTO {
    caTypeTaskPlanTempRelRecord?: CaTypeTaskPlanTempRelDTO;
    isNew?: boolean;
}