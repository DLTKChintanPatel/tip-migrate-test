import { BaseDTO } from '../dto/baseDTO.model';
import { ApqTypeHist } from '../domain/apqTypeHist.model';
export interface ApqTypeHistResponseDTO extends BaseDTO {
    apqTypeHist?: ApqTypeHist;
}