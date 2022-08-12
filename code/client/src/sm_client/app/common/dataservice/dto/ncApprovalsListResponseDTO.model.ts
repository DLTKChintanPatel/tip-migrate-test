import { BaseDTO } from '../dto/baseDTO.model';
import { NcAppr } from '../domain/ncAppr.model';
export interface NcApprovalsListResponseDTO extends BaseDTO {
    ApprovalsResponseDTO?: NcAppr[];
}