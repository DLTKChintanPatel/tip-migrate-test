import { BaseDTO } from '../dto/baseDTO.model';
import { DmAppr } from '../domain/dmAppr.model';
export interface DmApprovalsListResponseDTO extends BaseDTO {
    approvalsResponseDTO?: DmAppr[];
}