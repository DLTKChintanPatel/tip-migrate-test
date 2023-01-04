import { BaseDTO } from './baseDTO.model';
import { AcGtAccess } from '../domain/acGtAccess.model';

export interface GtStockRoomListResponseDTO extends BaseDTO {
    gtAccess?: AcGtAccess[];
}