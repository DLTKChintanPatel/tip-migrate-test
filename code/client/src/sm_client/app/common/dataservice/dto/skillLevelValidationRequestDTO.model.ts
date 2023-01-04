import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface SkillLevelValidationRequestDTO extends BaseRequestDTO {
    value?: string;
    valueSn?: number;
    valueType?: string;
}