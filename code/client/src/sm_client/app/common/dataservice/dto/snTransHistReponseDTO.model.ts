import { BaseDTO } from '../dto/baseDTO.model';
import { SnTransHist } from '../domain/snTransHist.model';
export interface SnTransHistReponseDTO extends BaseDTO {
    snTransHist?: SnTransHist[];
}