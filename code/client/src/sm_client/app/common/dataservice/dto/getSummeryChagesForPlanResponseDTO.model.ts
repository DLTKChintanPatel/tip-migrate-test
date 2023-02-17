import { BaseDTO } from '../dto/baseDTO.model';
import { GManufacturingChangeRecord } from '../domain/gManufacturingChangeRecord.model';
export interface GetSummeryChagesForPlanResponseDTO extends BaseDTO {
    summeryChanges?: GManufacturingChangeRecord[];
    dateModified?: string;
    revisedBy?: string;
    auditRevision?: number;
}