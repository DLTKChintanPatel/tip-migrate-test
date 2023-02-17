import { GtInventoryTrans } from "../domain/gtInventoryTrans.model";
import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface ConsumableTransactionRequestDTO extends BaseRequestDTO {
    gtType?: string;
    stockRoom?: string;
    loginId?: string;
    location?: string;
    project?: string;
    contract?: string;
    workOrder?: string;
    comments?: string;
    dateTaken?: Date;
    continueCheckOut?: Boolean;
    warningAccepted?: string[];
    gtInventoryTransList?: GtInventoryTrans[];
}