import {GCountryCode} from '../domain/gCountryCode.model';
import {BaseDTO} from './baseDTO.model';

export interface CountryCodeQueryResponseDTO extends BaseDTO {
    countryCodeList?: (GCountryCode) [];
    message?: string;
    messageType?: string;
}