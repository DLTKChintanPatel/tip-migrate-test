import { GCategory } from '../domain/gCategory.model';
import { BaseRequestDTO } from './baseRequestDTO.model';
import { SuccessDTO } from './successDTO.model';

export interface GCategorySaveUpdateResponseDTO extends BaseRequestDTO {
    gCategory?: GCategory;
}