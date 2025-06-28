import { GNotificationTemplate } from "../domain/gNotificationTemplate.model";
import { BaseDTO } from "./baseDTO.model";


export interface GetNotificationTemplateResponseDTO extends BaseDTO {
    notificationTemplateList?: (GNotificationTemplate)[];
}