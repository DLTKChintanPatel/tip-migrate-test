import { CustomElementCreateRequestDTO } from '../dto/customElementCreateRequestDTO.model';
export interface SfeSpcDataEntryUpdateRequestDTO extends CustomElementCreateRequestDTO {
    isNew?: boolean;
    minimum?: number;
    target?: number;
    maximum?: number;
    sampleSize?: number;
    units2?: string;
    method?: string;
}