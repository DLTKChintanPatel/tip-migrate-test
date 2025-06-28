import { BaseDTO } from '../dto/baseDTO.model';
import { GVendor } from '../domain/gVendor.model';
import { GVendorSites } from '../domain/gVendorSites.model';
export interface SupplierSiteCodesResponseDTO extends BaseDTO {
    gVendor?: GVendor;
    siteCodes?: string[];
    gVendorSitesList?: GVendorSites[];
}