import { BaseDTO } from './baseDTO.model';
import { AcPersonnelTitle } from '../domain/acPersonnelTitle.model';

export interface GetPersonnelTitleDTO extends BaseDTO {
    acPersonnelTitle?: AcPersonnelTitle;
}