import { GCountryCode } from '../domain/gCountryCode.model';
import { SuccessDTO } from './successDTO.model';

export class SaveCountryCodeResponseDTO extends SuccessDTO {
    gCountryCode?: GCountryCode;
}