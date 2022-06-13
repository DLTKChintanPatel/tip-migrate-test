import { TmJobCode } from '../domain/tmJobCode.model';
import { BaseRequestDTO } from './baseRequestDTO.model';

export interface JobTypeUpdateRequestDTO  extends BaseRequestDTO{
    jobTypeRecord?: TmJobCode;
    isNew?: boolean;
    reactivating?: boolean;
}