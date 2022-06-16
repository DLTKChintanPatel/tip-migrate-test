import { SkillPersonnelDataDTO } from "../domain/skillPersonnelDataDTO.model";
import { BaseDTO } from "./baseDTO.model";




export interface FindFormSkillPersonnelResponseDTO extends BaseDTO {
    skillPersonnelList?: SkillPersonnelDataDTO[];
}