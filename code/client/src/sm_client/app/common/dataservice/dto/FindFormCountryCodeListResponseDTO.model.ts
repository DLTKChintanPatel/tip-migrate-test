import { BaseDTO } from './baseDTO.model';
import { GCountryCode } from '../domain/gCountryCode.model';

export interface FindFormCountryCodeListResponseDTO extends BaseDTO {
    gCountryCodeList?: GCountryCode[];
}