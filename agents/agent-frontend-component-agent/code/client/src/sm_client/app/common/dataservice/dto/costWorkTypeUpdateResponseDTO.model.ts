import { BaseDTO } from './baseDTO.model';
import { ChCostWorkType } from '../domain/chCostWorkType.model';

export interface CostWorkTypeUpdateResponseDTO extends BaseDTO{
    costWorkType?: ChCostWorkType;
}