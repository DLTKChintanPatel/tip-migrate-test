import { BaseDTO } from '../dto/baseDTO.model';
export interface SkillRelationListByPersonnelCommonRequestDTO extends BaseDTO {
    pisn?: number;
    businessUnit?: string;
    skillLevel?: string;
    personnelId?: string;
    loginId?: string;
    newLoginId?: string;
    includeHistory?: boolean;
}