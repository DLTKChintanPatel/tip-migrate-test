import { BaseRequestDTO } from "./baseRequestDTO.model";



export interface FindFormSkillPersonnelRequestDTO extends BaseRequestDTO {
    skillLevel?: string;
    businessUnit?: string;
    operationType?: string;
    supervisor?: string;
}