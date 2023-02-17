import { BaseDTO } from '../dto/baseDTO.model';
import { InspectionSaveCritDTO } from '../dto/inspectionSaveCritDTO.model';
import { IpCritRequiredTools } from '../domain/ipCritRequiredTools.model';
export interface InsertCommonCriteriaResponseDTO extends BaseDTO {
    ipCrit?: InspectionSaveCritDTO[];
    commonCritRequiredTools?: IpCritRequiredTools[];
}