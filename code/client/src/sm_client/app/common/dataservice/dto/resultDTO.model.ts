import { DmNotifications } from "../domain/dmNotifications.model";
import { BaseDTO } from "./baseDTO.model";

export interface ResultDTO extends BaseDTO {
    success?: boolean;
    pkValue?: number;
    dateRevised?: Date;
    revisedBy?: string;
    dmNotifications?: DmNotifications[];
}
