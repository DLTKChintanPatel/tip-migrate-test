import { BaseDTO } from './baseDTO.model';
import { LanguageListDTO } from './languageListDTO.model';
export interface LanguageResponseDTO extends BaseDTO {
    langList?: LanguageListDTO[];
}