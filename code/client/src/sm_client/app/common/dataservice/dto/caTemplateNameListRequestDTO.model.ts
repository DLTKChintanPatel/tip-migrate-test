import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CaTemplateNameListRequestDTO extends BaseRequestDTO {
    templateName?: string;
    templateDesc?: string;
}