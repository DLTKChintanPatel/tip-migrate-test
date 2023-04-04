import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GtUpdateCaliResultsRequestObj } from '../dto/gtUpdateCaliResultsRequestObj.model';
export interface GtUpdateCaliResultsRequestDTO extends BaseRequestDTO {
    gtCalRecordDTO?: GtUpdateCaliResultsRequestObj;
    isCompleting?: boolean;
    isUpdating?: boolean;
    userAcceptedAllWarnings?: boolean;
    gtType?: string;
    gtsn?: number;
    toolValidWarningAccepted?: boolean;
    recordType?: string;
    requireSupplierValidation?: boolean;
}