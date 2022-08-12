import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface TemplateNameListRequestDTO extends BaseRequestDTO {
    templateName?: string;
    templateDesc?: string;
}