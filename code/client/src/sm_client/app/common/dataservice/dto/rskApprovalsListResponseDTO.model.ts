import { BaseDTO } from '../dto/baseDTO.model';
import { RskAppr } from '../domain/rskAppr.model';
export interface RskApprovalsListResponseDTO extends BaseDTO {
    rskApprList?: RskAppr[];
}