import {BaseInterface} from "./baseInterface.model";

export class UserSkillLevelAccessInfo implements BaseInterface{
    skillLevel?: string;
    skillDesc?: string;
    skillCurrent?: string;
    hasSkillObtained?: string;
    hasSkillExpired?: string;
    dateExpired?: string;
}