import { GInspSkillClass } from "../domain/gInspSkillClass.model";
import { BaseDTO } from "./baseDTO.model";


export interface SkillClassificationUpdateResponseDTO extends BaseDTO {
      skillClassificationRecord?: GInspSkillClass ;
}