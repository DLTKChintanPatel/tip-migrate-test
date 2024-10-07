import { GDmVendorRel } from '../domain/gDmVendorRel.model';
export interface GDmVendorRelRequestDTO {
    dmsn?: number;
    businessUnit?: string;
    dmsnBusinessUnit?: string;
    dmVendorRelList?: GDmVendorRel[];
    ignoreDuplicate?: boolean;
    autoAssociateSuppliers?: boolean;
}