import { BaseDTO } from './baseDTO.model';
import { GWorkCenter } from '../domain/gWorkCenter.model';

export interface WorkCenterUpdateResponseDTO extends BaseDTO{
    workRecord?: GWorkCenter;
}