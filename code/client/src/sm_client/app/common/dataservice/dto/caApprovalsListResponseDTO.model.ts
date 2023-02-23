import { BaseDTO } from '../dto/baseDTO.model';
import { CaAppr } from '../domain/caAppr.model';
export interface CaApprovalsListResponseDTO extends BaseDTO {
    approvalsResponseDTO?: CaAppr[];
}