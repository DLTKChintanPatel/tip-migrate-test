import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface SourceCodeListRequestDTO extends BaseRequestDTO {
    sourceCode?: string;
    sourceDesc?: string;
    chType?: string;
}