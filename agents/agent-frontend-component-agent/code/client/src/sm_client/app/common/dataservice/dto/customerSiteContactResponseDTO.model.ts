import { BaseDTO } from '../dto/baseDTO.model';
import { GCustomerSiteContacts } from '../domain/gCustomerSiteContacts.model';
export interface CustomerSiteContactResponseDTO extends BaseDTO {
    customerSiteContactsData?: GCustomerSiteContacts[];
}