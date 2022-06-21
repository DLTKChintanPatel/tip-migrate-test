
import { BaseRequestDTO } from './baseRequestDTO.model';

export interface GetTmJobCodeListRequestDTO extends BaseRequestDTO {
    jobCode?: string;
    jobCodeDesc?: string;
}