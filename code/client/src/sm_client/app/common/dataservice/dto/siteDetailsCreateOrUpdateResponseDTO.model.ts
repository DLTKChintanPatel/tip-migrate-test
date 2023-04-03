import { BaseDTO } from '../dto/baseDTO.model';
import { GVendorSites } from '../domain/gVendorSites.model';
export interface SiteDetailsCreateOrUpdateResponseDTO extends BaseDTO {
    isSuccess?: boolean;
    smRecord?: GVendorSites;
}