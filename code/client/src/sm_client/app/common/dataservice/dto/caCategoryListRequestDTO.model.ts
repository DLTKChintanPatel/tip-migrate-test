import { BaseRequestDTO } from './baseRequestDTO.model';

export interface CaCategoryListRequestDTO extends BaseRequestDTO {
    caType?: string;
    caCategory?: string;
    caCategoryDesc?: string;
    RStatus?: string;
}