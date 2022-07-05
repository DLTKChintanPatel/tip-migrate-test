import { GInspSkillClass } from "../domain/gInspSkillClass.model";
import { BaseRequestDTO } from "./baseRequestDTO.model";



export interface SkillClassificationUpdateRequestDTO extends BaseRequestDTO {
       skillClassificationRecord?: GInspSkillClass;
       isNew?: boolean;
       reactivating?: boolean;
}