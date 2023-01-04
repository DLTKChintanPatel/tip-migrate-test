import { BaseRequestDTO } from './baseRequestDTO.model';

export interface CaHumanFactoryCategoryListRequestDTO extends BaseRequestDTO {
    humanFactorCategory?: string;
    humanFactorCategoryDesc?: string;
    RStatus?: string;
    businessUnit?: string;
}