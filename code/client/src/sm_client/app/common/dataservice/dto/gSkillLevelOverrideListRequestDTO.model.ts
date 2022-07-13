import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface GSkillLevelOverrideListRequestDTO extends BaseRequestDTO {
    moduleType?: string;
    sn?: number;
}