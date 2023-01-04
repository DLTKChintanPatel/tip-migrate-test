import { BaseDTO } from './baseDTO.model';
import { ChCostWorkType } from '../domain/chCostWorkType.model';

export interface CostWorkTypeListResponseDTO  extends BaseDTO{
    costWorkTypeList?: ChCostWorkType[];
}