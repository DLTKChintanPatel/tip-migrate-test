import { BaseDTO } from "./baseDTO.model";
import { ChCustomerType } from "../domain/chCustomerType.model";

export interface CustomerTypeUpdateResponseDTO extends BaseDTO {
    customerType?: ChCustomerType;
}