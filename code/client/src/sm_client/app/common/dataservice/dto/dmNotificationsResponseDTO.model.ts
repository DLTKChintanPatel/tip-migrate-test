import { BaseDTO } from '../dto/baseDTO.model';
import { DmNotifications } from '../domain/dmNotifications.model';
export interface DmNotificationsResponseDTO extends BaseDTO {
    dmNotifications?: DmNotifications;
}