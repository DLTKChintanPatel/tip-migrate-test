import { GCategory } from '../domain/gCategory.model';
import { BaseRequestDTO } from './baseRequestDTO.model';

export interface GCategorySaveUpdateRequestDTO extends BaseRequestDTO{
    gCategory?: GCategory;
    isReactivating?: boolean;
}