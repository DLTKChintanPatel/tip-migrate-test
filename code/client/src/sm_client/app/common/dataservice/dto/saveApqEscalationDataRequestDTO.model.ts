import { BaseRequestDTO } from "./baseRequestDTO.model";
import { ApqRecord } from "../domain/apqRecord.model";


export interface SaveApqEscalationDataRequestDTO extends BaseRequestDTO {
    apqRecord?: ApqRecord;
    apqType?: string[];
    apqNumber?: string;
    nextEscDate?: Date | string;
    selectedStatus?: string[];
}