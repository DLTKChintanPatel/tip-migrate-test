import { BaseDTO } from '../dto/baseDTO.model';
import { GPlanAppr } from '../domain/gPlanAppr.model';
export interface GPlanApprListResponseDTO extends BaseDTO {
    gplanApprList?: GPlanAppr[];
}