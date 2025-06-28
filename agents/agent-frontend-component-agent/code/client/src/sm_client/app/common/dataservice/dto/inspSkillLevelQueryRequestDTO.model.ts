import { BaseDTO } from '../dto/baseDTO.model';
export interface InspSkillLevelQueryRequestDTO extends BaseDTO {
    skillLevel?: string;
    skillDesc?: string;
    preSkillLevel?: string;
    businessUnit?: string;
    rStatus?: string;
    appliesToAm?: string;
    appliesToNc?: string;
    appliesToCa?: string;
    appliesToRi?: string;
    appliesToGt?: string;
    appliesToSn?: string;
    appliesToIp?: string;
    appliesToTm?: string;
    queryLbu?: boolean;
    allowSupervisorOverride?: string;
}