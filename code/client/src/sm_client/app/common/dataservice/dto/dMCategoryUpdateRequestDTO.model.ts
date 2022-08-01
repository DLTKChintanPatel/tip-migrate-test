import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { DmCategory } from '../domain/dmCategory.model';
export interface DMCategoryUpdateRequestDTO extends BaseRequestDTO {
    dmCategory?: DmCategory;
    isNew?: boolean;
    isReactivating?: boolean;
}