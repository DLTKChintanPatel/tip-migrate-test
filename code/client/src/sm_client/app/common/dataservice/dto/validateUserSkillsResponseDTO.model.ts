import { BaseDTO } from '../dto/baseDTO.model';
import { GOperation } from '../domain/gOperation.model';
import { UserSkillLevelAccessInfo } from '../dto/userSkillLevelAccessInfo.model';
export interface ValidateUserSkillsResponseDTO extends BaseDTO {
    hasSkills?: boolean;
    clockOn?: boolean;
    operationRecord?: GOperation;
    userRequiredSkillLevelAccessInfo?: UserSkillLevelAccessInfo[];
    disableReverseButton?: boolean;
    eligibleForPerformingReverse?: boolean;
}