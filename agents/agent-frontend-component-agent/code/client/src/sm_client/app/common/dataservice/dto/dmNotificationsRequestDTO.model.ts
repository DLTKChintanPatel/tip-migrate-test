import { DmNotifications } from '../domain/dmNotifications.model';
export interface DmNotificationsRequestDTO {
    dmsn?: number;
    businessUnit?: string;
    dmNotificationsList?: DmNotifications[];
    isDelete?: boolean;
}