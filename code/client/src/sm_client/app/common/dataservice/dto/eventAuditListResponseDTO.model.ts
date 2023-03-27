import { BaseDTO } from '../dto/baseDTO.model';
import { SnEventHist } from '../domain/snEventHist.model';
export interface EventAuditListResponseDTO extends BaseDTO {
    eventAuditList?: SnEventHist[];
}