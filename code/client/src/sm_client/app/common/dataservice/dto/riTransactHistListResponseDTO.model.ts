import { BaseDTO } from '../dto/baseDTO.model';
import { RiTransactHist } from '../domain/riTransactHist.model';
export interface RiTransactHistListResponseDTO extends BaseDTO {
    histList?: RiTransactHist[];
}