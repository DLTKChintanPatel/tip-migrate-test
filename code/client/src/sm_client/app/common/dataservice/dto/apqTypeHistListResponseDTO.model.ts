import { BaseDTO } from '../dto/baseDTO.model';
import { ApqTypeHist } from '../domain/apqTypeHist.model';
export interface ApqTypeHistListResponseDTO extends BaseDTO {
    apqTypeHistList?: ApqTypeHist[];
}