import { BaseDTO } from '../dto/baseDTO.model';
import { TmSkillToProc } from '../domain/tmSkillToProc.model';
import { TmSkillToPrereqSkill } from '../domain/tmSkillToPrereqSkill.model';
import { TmSkillToCourseTemplate } from '../domain/tmSkillToCourseTemplate.model';
export interface GetSkillTrainingGridDataResponseDTO extends BaseDTO {
    tmSkillToProcList?: TmSkillToProc[];
    tmSkillToPrereqSkillList?: TmSkillToPrereqSkill[];
    tmSkillToCourseTemplateList?: TmSkillToCourseTemplate[];
}