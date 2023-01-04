import { BaseRequestDTO } from "./baseRequestDTO.model";
import { RskRecord } from "../domain/rskRecord.model";

export interface SaveRskEscalationDataRequestDTO extends BaseRequestDTO {
    rskRecord?: RskRecord;
    rskType?: string[];
    rskNumber?: string;
    nextEscDate?: string;
    selectedStatus?: string[];
}