import { BaseDTO } from '../dto/baseDTO.model';
import { GOperationHist } from '../domain/gOperationHist.model';
export interface OperationCodeAuditTrailResponseDTO extends BaseDTO {
    gOperationHistList?: GOperationHist[];
}