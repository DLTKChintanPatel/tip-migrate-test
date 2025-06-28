import { BaseDTO } from '../dto/baseDTO.model';
import { GtTestStaionAuditTrailObj } from '../dto/gtTestStaionAuditTrailObj.model';
export interface GtTestStaionAuditTrailResponseDTO extends BaseDTO {
    testStationAuditTrailList?: GtTestStaionAuditTrailObj[];
}