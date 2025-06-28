import { FmeRecord } from "../domain/fmeRecord.model";
import { BaseRequestDTO } from "./baseRequestDTO.model";



export interface SaveFmeEscalationDataRequestDTO extends BaseRequestDTO {
     fmeRecord?: FmeRecord;
     fmeType?: string[];
     fmeNumber?: string;
     nextEscDate?: Date | string;
     selectedStatus?: string[];

}