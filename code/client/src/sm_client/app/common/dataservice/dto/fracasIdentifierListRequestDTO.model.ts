import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface FracasIdentifierListRequestDTO extends BaseRequestDTO {
    fracasIdentifier?: string;
    description?: string;
}