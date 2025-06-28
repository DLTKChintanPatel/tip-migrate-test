import { InspectionSaveCritDTO } from '../dto/inspectionSaveCritDTO.model';
import { SerialNumberSaveDTO } from '../dto/serialNumberSaveDTO.model';
export interface InsertCommonCriteriaRequestDTO {
    ipsn?: number;
    ipCrit?: InspectionSaveCritDTO;
    serialNumbers?: SerialNumberSaveDTO[];
    lotQty?: number;
    requireSerialMeasurements?: string;
}