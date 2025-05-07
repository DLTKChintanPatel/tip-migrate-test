import { BaseRequestDTO } from "./baseRequestDTO.model";
import { TcmLabelDTO } from "./tcmLabelDTO.model";

export interface TCMInventoryReportRequestDTO extends BaseRequestDTO {
    inventoryList?: TcmLabelDTO[];
}