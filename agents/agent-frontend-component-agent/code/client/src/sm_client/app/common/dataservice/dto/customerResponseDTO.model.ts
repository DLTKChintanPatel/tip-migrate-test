import { BaseDTO } from '../dto/baseDTO.model';
import { GCustomer } from '../domain/gCustomer.model';
import { GCustomerSites } from '../domain/gCustomerSites.model';
export interface CustomerResponseDTO extends BaseDTO {
    customer?: GCustomer;
    customerSite?: GCustomerSites;
}