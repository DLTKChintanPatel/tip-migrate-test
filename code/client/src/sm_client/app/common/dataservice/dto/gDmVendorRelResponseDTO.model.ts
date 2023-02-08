import { BaseDTO } from '../dto/baseDTO.model';
import { GDmVendorRel } from '../domain/gDmVendorRel.model';
export interface GDmVendorRelResponseDTO extends BaseDTO {
    success?: boolean;
    pkValue?: number;
    dateRevised?: string;
    revisedBy?: string;
    dmVendorRel?: GDmVendorRel;
}