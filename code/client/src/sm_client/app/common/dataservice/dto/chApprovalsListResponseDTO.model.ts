import { BaseDTO } from '../dto/baseDTO.model';
import { ChAppr } from '../domain/chAppr.model';
export interface ChApprovalsListResponseDTO extends BaseDTO {
    approvalsResponseDTO?: ChAppr[];
}