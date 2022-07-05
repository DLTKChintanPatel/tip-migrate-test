import { GSkillsToEmp } from "../domain/gSkillsToEmp.model";
import { BaseDTO } from "./baseDTO.model";


export interface TmEscalationResponseDTO extends BaseDTO {
    escalationList?: GSkillsToEmp[];
}