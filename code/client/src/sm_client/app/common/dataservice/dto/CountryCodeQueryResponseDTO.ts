import {GCountryCode} from '../domain/gCountryCode';

export class CountryCodeQueryResponseDTO {
    countryCodeList: (GCountryCode) [];
    message: String;
    messageType: String;
    
    constructor() {

    }
}