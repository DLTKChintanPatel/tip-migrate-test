import { BaseDTO } from '../dto/baseDTO.model';
import { CaTaskPlanTemplateUpper } from '../domain/caTaskPlanTemplateUpper.model';
export interface CaTemplateNameListResponseDTO extends BaseDTO {
    templateNameList?: CaTaskPlanTemplateUpper[];
}