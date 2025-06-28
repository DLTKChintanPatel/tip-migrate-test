import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { FmeAppr } from '../domain/fmeAppr.model';
export interface FmeApprovalsListSaveRequestDTO extends BaseRequestDTO {
    fmesn?: number;
    fmeApprList?: FmeAppr[];
}