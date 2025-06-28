import {GCategory} from '../domain/GCategory.model';
import {BaseDTO} from './baseDTO.model';
export interface MDCategoryCodeQueryResponseDTO extends BaseDTO {
    gCategoryList?: (GCategory) [];
}