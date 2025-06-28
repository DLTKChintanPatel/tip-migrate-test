import { BaseDTO } from '../dto/baseDTO.model';
import { FmeAppr } from '../domain/fmeAppr.model';
export interface FmeApprovalsListResponseDTO extends BaseDTO {
    fmeApprList?: FmeAppr[];
}