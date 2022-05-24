import {GCountryCode} from '../domain/gCountryCode.model';
import {BaseDTO} from './baseDTO.model';

export class CountryCodeQueryResponseDTO extends BaseDTO {
    countryCodeList?: (GCountryCode) [];
    message?: string;
    messageType?: string;
}