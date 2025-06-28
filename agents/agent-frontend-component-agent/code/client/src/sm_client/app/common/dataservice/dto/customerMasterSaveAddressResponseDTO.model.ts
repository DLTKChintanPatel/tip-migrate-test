import { BaseDTO } from '../dto/baseDTO.model';
import { GCustomerSites } from '../domain/gCustomerSites.model';
export interface CustomerMasterSaveAddressResponseDTO extends BaseDTO {
    gCustomerSites?: GCustomerSites[];
}