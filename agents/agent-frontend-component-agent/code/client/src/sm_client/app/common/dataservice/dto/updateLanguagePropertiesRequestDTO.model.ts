import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { KeyLabelDTO } from '../dto/keyLabelDTO.model';
export interface UpdateLanguagePropertiesRequestDTO extends BaseRequestDTO {
    changes?: KeyLabelDTO[];
    language?: string;
}