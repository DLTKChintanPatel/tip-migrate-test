import { BaseDTO } from '../dto/baseDTO.model';
import { RiPoLineItem } from '../domain/riPoLineItem.model';
import { GItemMaster } from '../domain/gItemMaster.model';
import { GVendorSites } from '../domain/gVendorSites.model';
import { RiPoLineShipment } from '../domain/riPoLineShipment.model';
export interface SiRecordsResponseDTO extends BaseDTO {
    siRecord?: RiPoLineItem;
    siPartRecord?: GItemMaster;
    vendorDetails?: GVendorSites;
    shipmentList?: RiPoLineShipment[];
    createdQty?: number;
}