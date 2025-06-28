import { GDmVendorRel } from '../domain/gDmVendorRel.model';
export interface DmSupplierDTO extends GDmVendorRel {
    vname?: string;
    vtype?: string;
    srCategory?: string;
    notification?: string;
}