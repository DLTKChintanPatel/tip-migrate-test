import { ChCostWorkType } from '../domain/chCostWorkType.model';
import { BaseRequestDTO } from './baseRequestDTO.model';


export interface CostWorkTypeUpdateRequestDTO extends BaseRequestDTO{
    costWorkType?: ChCostWorkType;
    isNew?: boolean;
    isReactivating?: boolean;
}