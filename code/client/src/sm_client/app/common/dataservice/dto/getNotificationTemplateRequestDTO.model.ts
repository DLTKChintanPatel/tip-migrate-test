import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface GetNotificationTemplateRequestDTO extends BaseRequestDTO {
    moduleType?: string;
}