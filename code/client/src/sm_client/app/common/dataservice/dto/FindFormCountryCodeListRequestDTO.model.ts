import { BaseRequestDTO } from './baseRequestDTO.model';

export interface FindFormCountryCodeListRequestDTO extends BaseRequestDTO {
    countryCode?: string;
    countryName?: string;
}