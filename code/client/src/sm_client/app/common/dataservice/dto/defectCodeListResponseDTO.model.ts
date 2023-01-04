import { BaseDTO } from './baseDTO.model';
import { GDefectCodes } from '../domain/gDefectCodes.model';

export interface DefectCodeListResponseDTO extends BaseDTO {
    gDefectCodes?: (GDefectCodes) [];
}