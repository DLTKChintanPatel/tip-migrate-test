import { BaseRequestDTO } from './baseRequestDTO.model';
import { GWorkCenter } from '../domain/gWorkCenter.model';

export interface WorkCenterListRequestDTO extends BaseRequestDTO{
    workCenter?: string;
    description?: string;
}