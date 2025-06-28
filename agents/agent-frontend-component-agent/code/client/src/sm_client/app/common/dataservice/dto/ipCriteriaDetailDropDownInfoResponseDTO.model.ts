import { BaseDTO } from '../dto/baseDTO.model';
import { GInspSkillLevel } from '../domain/gInspSkillLevel.model';
import { GClassCode } from '../domain/gClassCode.model';
import { GDefectLocation } from '../domain/gDefectLocation.model';
import { GSampleLevels } from '../domain/gSampleLevels.model';
import { GSamplePlans } from '../domain/gSamplePlans.model';
import { GAutoLevel } from '../domain/gAutoLevel.model';
export interface IpCriteriaDetailDropDownInfoResponseDTO extends BaseDTO {
    skillLevelList?: GInspSkillLevel[];
    classCodeList?: GClassCode[];
    defectLocationList?: GDefectLocation[];
    inspectionLevelList?: GSampleLevels[];
    methodList?: GSamplePlans[];
    autoInspectionList?: GAutoLevel[];
}