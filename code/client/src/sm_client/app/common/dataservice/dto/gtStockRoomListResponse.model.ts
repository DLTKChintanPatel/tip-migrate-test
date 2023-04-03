import { BaseDTO } from '../dto/baseDTO.model';
import { AcGtAccess } from '../domain/acGtAccess.model';
export interface GtStockRoomListResponse extends BaseDTO {
    gtAccess?: AcGtAccess[];
}