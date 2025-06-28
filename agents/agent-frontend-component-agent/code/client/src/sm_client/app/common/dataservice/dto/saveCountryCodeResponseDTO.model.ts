import { GCountryCode } from '../domain/gCountryCode.model';
import { SuccessDTO } from './successDTO.model';

export interface SaveCountryCodeResponseDTO extends SuccessDTO {
    gCountryCode?: GCountryCode;
}