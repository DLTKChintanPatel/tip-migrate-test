import { GCategory } from '../domain/GCategory.model';
import { BaseRequestDTO } from './baseRequestDTO.model';

export interface GCategorySaveUpdateRequestDTO extends BaseRequestDTO{
    gCategory?: GCategory;
    isReactivating?: boolean;
}