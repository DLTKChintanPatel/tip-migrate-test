import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { RskAppr } from '../domain/rskAppr.model';
export interface RskApprovalListSaveRequestDTO extends BaseRequestDTO {
    rsksn?: number;
    rskApprList?: RskAppr[];
}