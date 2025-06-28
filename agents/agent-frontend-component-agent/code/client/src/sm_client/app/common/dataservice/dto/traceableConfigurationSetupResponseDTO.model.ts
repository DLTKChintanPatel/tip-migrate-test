import { UserLoginResponseDTO } from '../dto/userLoginResponseDTO.model';
import { GSkillsToEmp } from '../domain/gSkillsToEmp.model';
export interface TraceableConfigurationSetupResponseDTO extends UserLoginResponseDTO {
    lockULConfgCmnt?: string;
    lowerConfigDel?: string;
    substWorkOrder?: string;
    allowChangeNontraceFields?: string;
    allowLowerConfigInsert?: string;
    allowConfigComplete?: string;
    allowDeviceApprConfig?: string;
    allowDevhistPriorConfig?: string;
    useDevHistRecsOnly?: string;
    enableConfigUpdate?: string;
    allowConfigUpdate?: string;
    allowConfigCreate?: string;
    deviceApprSkillLevel?: string;
    allowDupLl?: string;
    gSkillsToEmpList?: GSkillsToEmp[];
}