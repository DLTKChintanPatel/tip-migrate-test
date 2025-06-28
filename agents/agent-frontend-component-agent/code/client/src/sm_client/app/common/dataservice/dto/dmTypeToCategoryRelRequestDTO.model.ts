import { BaseDTO } from "./baseDTO.model";

export interface DmTypeToCategoryRelRequestDTO extends BaseDTO {
    dmTypeToCatRelPk?: number;
    dmTypeCode?: string;
    dmCategory?: string;
    businessUnit?: string;
    categoryDesc?: string;
    origBusinessUnit?: string;
}