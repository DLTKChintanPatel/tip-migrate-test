
import { GNotificationTemplate } from "../domain/gNotificationTemplate.model";
import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface SaveNotificationTemplateDTO extends BaseRequestDTO {
    template?: GNotificationTemplate;
    content?: string;
    contentEdited?: boolean;
    recordType?: string;
    moduleType?: string;

}