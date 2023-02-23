import { BaseDTO } from '../dto/baseDTO.model';
import { CorrectHist } from '../domain/correctHist.model';
export interface CorrectHistListResponseDTO extends BaseDTO {
    correctHistList?: CorrectHist[];
}