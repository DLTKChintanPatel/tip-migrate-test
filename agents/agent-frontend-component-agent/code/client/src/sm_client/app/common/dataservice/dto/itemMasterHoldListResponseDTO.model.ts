import { BaseDTO } from '../dto/baseDTO.model';
import { GItemMasterHold } from '../domain/gItemMasterHold.model';
import { GItemMasterHoldAudit } from '../domain/gItemMasterHoldAudit.model';
export interface ItemMasterHoldListResponseDTO extends BaseDTO {
    gItemMasterHoldList?: GItemMasterHold[];
    gItemMasterHoldAuditList?: GItemMasterHoldAudit[];
}