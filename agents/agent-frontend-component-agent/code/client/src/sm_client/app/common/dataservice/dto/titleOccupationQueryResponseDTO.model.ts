import { BaseDTO } from './baseDTO.model';
import { AcPersonnelTitle } from '../domain/acPersonnelTitle.model';

export interface TitleOccupationQueryResponseDTO extends BaseDTO {
    personnelTitleList?: (AcPersonnelTitle) [];
}