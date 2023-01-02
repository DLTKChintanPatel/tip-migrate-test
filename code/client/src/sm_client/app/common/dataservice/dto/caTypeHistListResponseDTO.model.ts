import { BaseDTO } from '../dto/baseDTO.model';
import { CaTypeHist } from '../domain/caTypeHist.model';
export interface CaTypeHistListResponseDTO extends BaseDTO {
    caTypeHistList?: CaTypeHist[];
}