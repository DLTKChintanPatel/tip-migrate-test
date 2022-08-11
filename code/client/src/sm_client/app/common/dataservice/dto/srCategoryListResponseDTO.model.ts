import { BaseDTO } from '../dto/baseDTO.model';
import { SrCategoryDTO } from '../dto/srCategoryDTO.model';
export interface SrCategoryListResponseDTO extends BaseDTO {
    srCategoryList?: SrCategoryDTO[];
}