import { GDmVendorRel } from '../domain/gDmVendorRel.model';
export interface GDmVendorRelRequestDTO {
    dmsn?: number;
    businessUnit?: string;
    dmVendorRelList?: GDmVendorRel[];
    ignoreDuplicate?: Boolean;
    autoAssociateSuppliers?: Boolean;
}