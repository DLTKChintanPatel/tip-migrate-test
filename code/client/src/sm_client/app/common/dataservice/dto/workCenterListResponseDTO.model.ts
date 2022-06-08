import { BaseDTO } from './baseDTO.model';
import { GWorkCenter } from '../domain/gWorkCenter.model';

export interface WorkCenterListResponseDTO extends BaseDTO{
    workCenterList?: (GWorkCenter) [];
}