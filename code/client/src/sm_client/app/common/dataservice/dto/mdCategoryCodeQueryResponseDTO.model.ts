import {GCategory} from '../domain/gCategory.model';
import {BaseDTO} from './baseDTO.model';
export interface MDCategoryCodeQueryResponseDTO extends BaseDTO {
    gCategoryList?: (GCategory) [];
}