import { BaseDTO } from "./baseDTO.model";

export interface GtCategoryResponseDTO extends BaseDTO {
    category?: string;
    categoryDesc?: string;
    status?: string;
    businessUnit?: string;
    revisedBy?: string;
    dateRevised?: string;
}