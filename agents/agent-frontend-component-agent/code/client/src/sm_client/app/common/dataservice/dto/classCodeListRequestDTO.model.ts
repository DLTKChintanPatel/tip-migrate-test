import { BaseRequestDTO } from './baseRequestDTO.model';

export interface ClassCodeListRequestDTO extends BaseRequestDTO {
    classCriticalityCode?: string,
    classification?: string,
    description?: string
}