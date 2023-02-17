import { BaseDTO } from '../dto/baseDTO.model';
import { FmeTypeHist } from '../domain/fmeTypeHist.model';
export interface FmeTypeHistResponseDTO extends BaseDTO {
    fmeTypeHist?: FmeTypeHist;
}