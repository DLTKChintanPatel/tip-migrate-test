import { BaseDTO } from "./baseDTO.model";
import { GtCategoryResponseDTO } from "./gtCategoryResponseDTO.model";

export interface GtCategoryResponseListDTO extends BaseDTO {
    gtCategoryList?: GtCategoryResponseDTO[];
}