import { BaseRequestDTO } from './baseRequestDTO.model';

export interface JobTypeListRequestDTO  extends BaseRequestDTO{
    jobCode?: string;
    jobCodeDesc?: string;
}