import { GInspSkillClass } from "../domain/gInspSkillClass.model";
import { BaseDTO } from "./baseDTO.model";



export interface SkillClassificationListResponseDTO extends BaseDTO {
    skillClassificationList?: GInspSkillClass[];
}