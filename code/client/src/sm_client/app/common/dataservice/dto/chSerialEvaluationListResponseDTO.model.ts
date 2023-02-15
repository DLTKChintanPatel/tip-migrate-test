import { BaseDTO } from '../dto/baseDTO.model';
import { ChSerialEvaluation } from '../domain/chSerialEvaluation.model';
export interface ChSerialEvaluationListResponseDTO extends BaseDTO {
    chSerialEvaluationList?: ChSerialEvaluation[];
}