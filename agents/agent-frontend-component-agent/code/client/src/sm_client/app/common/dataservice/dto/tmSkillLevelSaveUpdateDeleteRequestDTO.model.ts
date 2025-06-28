import { BaseDTO } from '../dto/baseDTO.model';
import { GInspSkillLevel } from '../domain/gInspSkillLevel.model';
import { TmSkillToProc } from '../domain/tmSkillToProc.model';
import { TmSkillToPrereqSkill } from '../domain/tmSkillToPrereqSkill.model';
import { TmSkillToCourseTemplate } from '../domain/tmSkillToCourseTemplate.model';
export interface TmSkillLevelSaveUpdateDeleteRequestDTO extends BaseDTO {
    gInspSkillLevel?: GInspSkillLevel;
    businessUnit?: string;
    isCreating?: boolean;
    isUpdating?: boolean;
    isDeleting?: boolean;
    isReactivating?: boolean;
    isAppicableProcModified?: boolean;
    isPreqReqSkillModified?: boolean;
    isCourseIdModified?: boolean;
    tmSkillToProcList?: TmSkillToProc[];
    tmSkillToPrereqSkillList?: TmSkillToPrereqSkill[];
    tmSkillToCourseTemplateList?: TmSkillToCourseTemplate[];
    userAcceptedWarnings?: boolean;
}