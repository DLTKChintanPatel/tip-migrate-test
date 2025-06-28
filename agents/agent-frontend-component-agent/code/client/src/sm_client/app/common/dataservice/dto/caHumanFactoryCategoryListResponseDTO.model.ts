import { CaHumanFactorCategory } from "../domain/caHumanFactorCategory.model";
import { BaseDTO } from "./baseDTO.model";

export interface CaHumanFactoryCategoryListResponseDTO extends BaseDTO {
    caHumanFactoryCategoryList?: (CaHumanFactorCategory)[];
}