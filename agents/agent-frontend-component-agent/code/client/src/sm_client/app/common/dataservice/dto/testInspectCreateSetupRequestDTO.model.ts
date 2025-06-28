import { BaseDTO } from '../dto/baseDTO.model';
export interface TestInspectCreateSetupRequestDTO extends BaseDTO {
    businessUnit?: string;
    masterBusinessUnit?: string;
    workOrder?: string;
    operationCode?: string;
    stepOrder?: number;
    subStepOrder?: number;
    loginId?: string;
    goperationHistPk?: number;
}