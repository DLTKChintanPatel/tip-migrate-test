import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface VendorContactInfoRequestDTO extends BaseRequestDTO {
    supplier?: string;
    siteCode?: string;
    contactType?: string;
}