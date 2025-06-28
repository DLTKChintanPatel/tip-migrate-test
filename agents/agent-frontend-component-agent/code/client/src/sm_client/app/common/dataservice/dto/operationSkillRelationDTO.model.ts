import { GOperationToSkill } from '../domain/gOperationToSkill.model';
export interface OperationSkillRelationDTO {
    gOperationToSkill?: GOperationToSkill;
    skillDesc?: string;
}