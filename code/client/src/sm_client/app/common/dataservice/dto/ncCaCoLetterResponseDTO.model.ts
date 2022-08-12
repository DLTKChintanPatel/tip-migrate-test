import { BaseDTO } from '../dto/baseDTO.model';
import { NclineC } from '../domain/nclineC.model';
export interface NcCaCoLetterResponseDTO extends BaseDTO {
    nclineC?: NclineC;
}