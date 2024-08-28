import { BaseDTO } from '../dto/baseDTO.model';
import { GDmVendorRel } from '../domain/gDmVendorRel.model';
import { DmNotifications } from '../domain/dmNotifications.model';
import { List } from 'lodash';
export interface GDmVendorRelResponseDTO extends BaseDTO {
    success?: boolean;
    pkValue?: number;
    dateRevised?: string;
    revisedBy?: string;
    dmVendorRel?: GDmVendorRel;
    dmNotifications?: List<DmNotifications>;
}