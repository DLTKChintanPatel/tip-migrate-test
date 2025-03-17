import { GDmVendorRel } from '../domain/gDmVendorRel.model';
import { BaseDTO } from './baseDTO.model';

export interface GDmVendorRelRequestDTO extends BaseDTO {
    dmsn?: number;
    businessUnit?: string;
    dmsnBusinessUnit?: string;
    dmVendorRelList?: GDmVendorRel[];
    ignoreDuplicate?: boolean;
    autoAssociateSuppliers?: boolean;
}