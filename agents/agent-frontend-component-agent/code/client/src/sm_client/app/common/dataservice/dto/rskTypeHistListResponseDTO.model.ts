import { BaseDTO } from '../dto/baseDTO.model';
import { RskTypeHist } from '../domain/rskTypeHist.model';
export interface RskTypeHistListResponseDTO extends BaseDTO {
    rskTypeHistList?: RskTypeHist[];
}