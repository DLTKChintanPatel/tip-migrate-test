import { RiRecord } from '../domain/riRecord.model';
import { CustomDataDTO } from '../dto/customDataDTO.model';
export interface RiRecordListDTO extends RiRecord {
    customerNcnumber?: string;
    partDescription?: string;
    assignedToName?: string;
    inspByName?: string;
    supplierName?: string;
    customerName?: string;
    partOnHold?: string;
    additionalFields?: CustomDataDTO[];
}