import { BaseDTO } from '../dto/baseDTO.model';
import { GCustomerSites } from '../domain/gCustomerSites.model';
import { CustomerPartNumberRelDTO } from '../dto/customerPartNumberRelDTO.model';
export interface CustomerSitesResponseDTO extends BaseDTO {
    customerSitesData?: GCustomerSites[];
    customerPartNumberRel?: CustomerPartNumberRelDTO[];
}