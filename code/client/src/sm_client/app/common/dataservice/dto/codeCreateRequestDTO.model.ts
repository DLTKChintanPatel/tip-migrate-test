import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface CodeCreateRequestDTO extends BaseRequestDTO {
    code?: string;
    loginId?: string;
    description?: string;
}