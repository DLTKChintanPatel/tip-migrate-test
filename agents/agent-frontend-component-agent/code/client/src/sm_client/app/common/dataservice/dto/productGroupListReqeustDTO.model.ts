import { BaseRequestDTO } from './baseRequestDTO.model';

export interface ProductGroupListRequestDTO extends BaseRequestDTO {
    productGroup?: string,
    prodcutGroupDesc?: string,
    RStatus?: string;
    businessUnit?: string;
    queryLbu?: boolean;
}