import { BaseDTO } from './baseDTO.model';
import { GClassCode } from '../domain/gClassCode.model';


export interface ClassCodeListResponseDTO extends BaseDTO {
    classCodeList?: (GClassCode) [];
   
}