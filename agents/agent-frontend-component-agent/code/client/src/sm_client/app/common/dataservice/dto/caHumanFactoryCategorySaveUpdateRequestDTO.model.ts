
import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface CAHumanFactoryCategorySaveUpdateRequestDTO extends BaseRequestDTO {
    caHumanFactorCategoryPk?: number;
    humanFactorCategory?: string;
    humanFactorCategoryDesc?: string;
    RStatus?: string;
    businessUnit?: string;
    newRecord?: boolean;
    reactivating?: boolean;
}