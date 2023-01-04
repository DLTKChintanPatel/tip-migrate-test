import { BaseRequestDTO } from './baseRequestDTO.model';
import { GWorkCenter } from '../domain/gWorkCenter.model';

export interface WorkCenterUpdateRequestDTO extends BaseRequestDTO{
    workRecord?: GWorkCenter;
    isNew?: boolean;
    reactivating?: boolean;
}