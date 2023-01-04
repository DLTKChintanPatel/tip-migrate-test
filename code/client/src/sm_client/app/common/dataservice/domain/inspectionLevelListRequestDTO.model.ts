import { BaseRequestDTO } from "../dto/baseRequestDTO.model";

export interface InspectionLevelListRequestDTO extends BaseRequestDTO {
    inspectionLevel?: string;
    inspLevelName?: string;
}