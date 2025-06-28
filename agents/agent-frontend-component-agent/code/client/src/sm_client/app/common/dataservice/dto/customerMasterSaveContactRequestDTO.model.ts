import { RequestDTO } from '../dto/requestDTO.model';
import { GCustomerSiteContacts } from '../domain/gCustomerSiteContacts.model';
export interface CustomerMasterSaveContactRequestDTO extends RequestDTO {
    gCustomerSiteContacts?: GCustomerSiteContacts;
}