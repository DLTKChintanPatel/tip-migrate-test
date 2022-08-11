import { BaseDTO } from '../dto/baseDTO.model';
import { NcTaskPlanDTO } from '../dto/ncTaskPlanDTO.model';
import { Nonconform } from '../domain/nonconform.model';
export interface NcTaskPlanListDTO extends BaseDTO {
    ncTaskPlans?: NcTaskPlanDTO[];
    ncRecord?: Nonconform;
}