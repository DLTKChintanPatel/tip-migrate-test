import { BaseRequestDTO } from './baseRequestDTO.model';

export interface BinLocationListRequestDTO extends BaseRequestDTO {
    binLocationCode?: string,
    binLocationCodeDesc?: string,
}