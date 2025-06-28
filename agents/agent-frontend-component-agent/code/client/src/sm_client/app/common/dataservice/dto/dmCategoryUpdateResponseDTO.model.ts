import { BaseDTO } from '../dto/baseDTO.model';
import { DmCategory } from '../domain/dmCategory.model';
export interface DmCategoryUpdateResponseDTO extends BaseDTO {
    dmCategory?: DmCategory;
}