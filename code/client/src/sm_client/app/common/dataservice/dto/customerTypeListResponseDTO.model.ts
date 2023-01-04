import { BaseDTO } from "./baseDTO.model";
import { ChCustomerType } from '../domain/chCustomerType.model';

export interface CustomerTypeListResponseDTO extends BaseDTO {
    customerTypeList?: (ChCustomerType)[];
}