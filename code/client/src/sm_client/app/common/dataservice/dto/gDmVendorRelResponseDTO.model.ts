import { BaseDTO } from '../dto/baseDTO.model';
import { GDmVendorRel } from '../domain/gDmVendorRel.model';
import { DmNotifications } from '../domain/dmNotifications.model';
import { List } from 'lodash';
import { DmSupplierDTO } from './dmSupplierDTO.model';
export interface GDmVendorRelResponseDTO extends BaseDTO {
    success?: boolean;
    pkValue?: number;
    dateRevised?: string;
    revisedBy?: string;
    dmVendorRel?: GDmVendorRel;
    dmNotifications?: List<DmNotifications>;
    suppliers?: List<DmSupplierDTO>;
}