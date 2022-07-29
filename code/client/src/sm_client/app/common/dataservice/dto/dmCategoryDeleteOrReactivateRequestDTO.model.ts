import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { DmCategory } from '../domain/dmCategory.model';
export interface DmCategoryDeleteOrReactivateRequestDTO extends BaseRequestDTO {
    dmCategoryPk?: number;
    dmCategory?: DmCategory;
    isNew?: boolean;
    isReactivating?: boolean;
}