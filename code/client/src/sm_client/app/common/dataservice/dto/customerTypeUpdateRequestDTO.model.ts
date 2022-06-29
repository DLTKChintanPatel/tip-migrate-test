import { BaseRequestDTO } from "./baseRequestDTO.model";
import { ChCustomerType } from "../domain/chCustomerType.model";

export interface CustomerTypeUpdateRequestDTO extends BaseRequestDTO {
    customerType?: ChCustomerType;
    isNew?: boolean;
    isReactivating?: boolean;
}