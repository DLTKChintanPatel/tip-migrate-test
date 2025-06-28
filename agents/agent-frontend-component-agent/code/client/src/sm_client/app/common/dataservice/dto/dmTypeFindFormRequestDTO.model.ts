import { BaseRequestDTO } from './baseRequestDTO.model';

export interface FindFormDmTypeRequestDTO extends BaseRequestDTO{
    dmTypeCode?: string;
    typeDesc?: string;
}