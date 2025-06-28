import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface AcExportClassificationRequestDTO extends BaseRequestDTO {
    exportClassification?: string;
    exportClassificationDesc?: string;
    includeChild?: boolean;
}