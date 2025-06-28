import { BaseDTO } from '../dto/baseDTO.model';
export interface ApqTypeTaskPlanTempRelDTO extends BaseDTO {
    apqTypeTaskPlanTmpltPk?: number;
    apqType?: string;
    templateName?: string;
    templateDesc?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
}