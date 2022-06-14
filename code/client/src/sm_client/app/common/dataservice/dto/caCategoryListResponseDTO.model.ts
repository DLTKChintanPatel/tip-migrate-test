import { BaseDTO } from './baseDTO.model';
import { CaCategory } from '../domain/caCategory.model';

export interface CaCategoryListResponseDTO extends BaseDTO {
    caCategoryList?: CaCategory[];
}