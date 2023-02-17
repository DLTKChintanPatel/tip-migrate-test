import { BaseDTO } from '../dto/baseDTO.model';
import { FmeTypeHist } from '../domain/fmeTypeHist.model';
export interface FmeTypeHistListResponseDTO extends BaseDTO {
    fmeTypeHistList?: FmeTypeHist[];
}