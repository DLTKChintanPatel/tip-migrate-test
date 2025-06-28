import { BaseDTO } from '../dto/baseDTO.model';
export interface CmTypeTaskPlanTempRelDTO extends BaseDTO {
    cmTypeTaskPlanTmpltPk?: number;
    cmType?: string;
    templateName?: string;
    templateDesc?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
}