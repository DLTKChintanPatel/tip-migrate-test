
import { DmCategory } from '../domain/dmCategory.model';
import { BaseDTO } from './baseDTO.model';

export interface DMCategoryListResponseDTO extends BaseDTO{
    dmCategoryList?: (DmCategory) [];
}