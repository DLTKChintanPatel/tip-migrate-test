import { GDmVendorRel } from '../domain/gDmVendorRel.model';

export interface GDmVendorRelRequestFromSmDTO {
    supplier?: string;
    siteCode?: string;
    dmVendorRelList?: GDmVendorRel[];
    businessUnit?: string;
}