import { BaseDTO } from '../dto/baseDTO.model';
import { SnEventHist } from '../domain/snEventHist.model';
export interface EventAuditAtRevisionResponseDTO extends BaseDTO {
    eventAudit?: SnEventHist;
}