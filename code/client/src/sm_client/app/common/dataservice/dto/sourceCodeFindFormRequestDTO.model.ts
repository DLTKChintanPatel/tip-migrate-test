import { BaseRequestDTO } from "./baseRequestDTO.model";



export interface  SourceCodeFindFormRequestDTO extends BaseRequestDTO {
    sourceCode?: string;
    sourceDesc?: string;
}