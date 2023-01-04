import { ChCostWorkType } from '../domain/chCostWorkType.model';
import { BaseRequestDTO } from './baseRequestDTO.model';

export interface CostWorkTypeListRequestDTO extends BaseRequestDTO{
    costWorkType?: ChCostWorkType;
}