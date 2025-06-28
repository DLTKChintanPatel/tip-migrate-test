import { GSkillsToEmp } from "../domain/gSkillsToEmp.model";
import { BaseRequestDTO } from "./baseRequestDTO.model";



export interface TmEscalationUpdateRequestDTO extends BaseRequestDTO {
    escalation?: GSkillsToEmp;
}