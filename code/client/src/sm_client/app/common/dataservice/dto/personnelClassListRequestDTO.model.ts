import { BaseRequestDTO } from './baseRequestDTO.model';

export interface PersonnelClassListRequestDTO  extends BaseRequestDTO{
    personnelClass?: string;
    personnelClassDesc?: string;
}