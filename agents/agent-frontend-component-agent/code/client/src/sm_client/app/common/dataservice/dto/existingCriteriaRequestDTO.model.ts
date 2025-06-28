import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ExistingCriteriaRequestDTO extends BaseRequestDTO {
    toolNum?: string;
    businessUnit?: string;
}