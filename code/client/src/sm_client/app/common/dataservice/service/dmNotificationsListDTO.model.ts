import { BaseDTO } from '../dto/baseDTO.model';
import { DmNotifications } from '../domain/dmNotifications.model';
export interface DmNotificationsListDTO extends BaseDTO {
    dmNotifications?: DmNotifications[];
}