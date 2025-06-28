import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface DeleteDayOfWeekRequestDTO extends BaseRequestDTO {
    dow?: number;
}